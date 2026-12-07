import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { expect, test, type Page } from "@playwright/test";
import { MODULES } from "../../src/lib/modules";
import {
  MODULE_REFERENCES,
  PRACTICAL_CHECKPOINTS,
} from "../../src/lib/module-resources";

const ROUTES = [
  "/",
  "/modules",
  "/lab",
  "/progres",
  ...MODULES.map((module) => `/modules/${module.slug}`),
  "/not-found-for-audit",
];

function observeBrowserErrors(page: Page, currentRoute: () => string) {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() !== "error") return;
    if (
      currentRoute().endsWith("not-found-for-audit") &&
      message.text().includes("404")
    ) {
      return;
    }
    errors.push(`console [${currentRoute()}]: ${message.text()}`);
  });
  page.on("pageerror", (error) =>
    errors.push(`pageerror [${currentRoute()}]: ${error.message}`),
  );
  page.on("response", (response) => {
    if (response.status() >= 400 && !currentRoute().endsWith("not-found-for-audit")) {
      errors.push(
        `response [${currentRoute()}]: ${response.status()} ${response.url()}`,
      );
    }
  });
  return errors;
}

test("all public routes render without console/network failures", async ({ page }) => {
  let currentRoute = "/";
  const errors = observeBrowserErrors(page, () => currentRoute);

  for (const route of ROUTES) {
    currentRoute = route;
    const response = await page.goto(route, { waitUntil: "networkidle" });
    const expectedStatus = route.endsWith("not-found-for-audit") ? 404 : 200;
    expect(response?.status(), route).toBe(expectedStatus);
    await expect(page.locator("h1").first(), route).toBeVisible();
    if (route.endsWith("not-found-for-audit")) {
      await expect(page.getByText("Halaman ini tidak ada di peta.")).toBeVisible();
    }
  }

  expect(errors).toEqual([]);
});

test("every page has canonical + per-page Open Graph/Twitter + sharing image", async ({
  page,
  request,
}) => {
  const pages = [
    "/",
    "/modules",
    "/lab",
    "/progres",
    ...MODULES.map((module) => `/modules/${module.slug}`),
  ];

  for (const route of pages) {
    await page.goto(route, { waitUntil: "networkidle" });
    await expect(page.locator('link[rel="canonical"]'), route).toHaveAttribute(
      "href",
      /.+/,
    );
    await expect(page.locator('meta[property="og:title"]'), route).toHaveAttribute(
      "content",
      /.+/,
    );
    await expect(
      page.locator('meta[property="og:description"]'),
      route,
    ).toHaveAttribute("content", /.+/);
    await expect(page.locator('meta[property="og:url"]'), route).toHaveAttribute(
      "content",
      /.+/,
    );
    await expect(page.locator('meta[property="og:image"]'), route).toHaveAttribute(
      "content",
      /.+/,
    );
    await expect(page.locator('meta[name="twitter:card"]'), route).toHaveAttribute(
      "content",
      "summary_large_image",
    );
    await expect(page.locator('meta[name="twitter:image"]'), route).toHaveAttribute(
      "content",
      /.+/,
    );

    const imageUrl = await page
      .locator('meta[property="og:image"]')
      .getAttribute("content");
    expect(imageUrl, route).toBeTruthy();
    const imageResponse = await request.get(new URL(imageUrl!).toString());
    expect(imageResponse.status(), `${route} image ${imageUrl}`).toBe(200);
    expect(imageResponse.headers()["content-type"]).toContain("image/");
  }

  for (const asset of ["/sitemap.xml", "/robots.txt", "/favicon.ico", "/icon.svg"]) {
    const response = await request.get(asset);
    expect(response.status(), asset).toBe(200);
  }
});

test("every module has a practical checkpoint and verified-format official references", async ({
  page,
}) => {
  for (const module of MODULES) {
    const checkpoint = PRACTICAL_CHECKPOINTS[module.slug];
    await page.goto(`/modules/${module.slug}`, { waitUntil: "networkidle" });

    const practice = page.getByRole("region", { name: checkpoint.title });
    await expect(practice, module.slug).toBeVisible();
    await expect(practice.locator('input[type="checkbox"]')).toHaveCount(
      checkpoint.steps.length,
    );
    for (const step of checkpoint.steps) {
      await expect(practice.getByText(step)).toBeVisible();
    }

    const references = page.getByRole("region", { name: "Referensi terkait" });
    await expect(references, module.slug).toBeVisible();
    const links = references.locator("a[href^='https://']");
    expect(await links.count(), module.slug).toBeGreaterThanOrEqual(2);
    const expectedUrls = new Set(MODULE_REFERENCES[module.slug].map((item) => item.url));
    const actualUrls = await links.evaluateAll((anchors) =>
      anchors.map((anchor) => (anchor as HTMLAnchorElement).href),
    );
    for (const url of expectedUrls) {
      expect(actualUrls, module.slug).toContain(url);
    }
  }
});

test("a perfect quiz saves progress; failed answers feed review; progress can export", async ({
  page,
}) => {
  const module = MODULES[0];
  await page.goto(`/modules/${module.slug}`);

  for (let index = 0; index < module.quiz.length; index += 1) {
    const wrong = module.quiz[index].correctIndex === 0 ? 1 : 0;
    const choice = index === 0 ? wrong : module.quiz[index].correctIndex;
    await page
      .locator(`input[name="quiz-${module.slug}-${index}"][value="${choice}"]`)
      .check({ force: true });
  }
  await page.getByRole("button", { name: "Periksa jawaban" }).click();
  await expect(page.getByText("Belum lulus — skor 3/4.")).toBeVisible();
  await page.getByRole("button", { name: "Ulangi kuis" }).click();

  for (let index = 0; index < module.quiz.length; index += 1) {
    await page
      .locator(
        `input[name="quiz-${module.slug}-${index}"][value="${module.quiz[index].correctIndex}"]`,
      )
      .check({ force: true });
  }
  await page.getByRole("button", { name: "Periksa jawaban" }).click();
  await expect(page.getByText("Lulus — modul selesai.")).toBeVisible();

  const progress = await page.evaluate(() => {
    const raw = localStorage.getItem("cybersec-academy:progress:v1");
    return raw ? JSON.parse(raw) : null;
  });
  expect(progress.completed).toContain(module.slug);
  expect(progress.attempts[module.slug]).toBe(2);
  expect(progress.missedQuestionCounts[module.slug]["0"]).toBe(1);

  await page.goto("/progres");
  await expect(page.getByRole("region", { name: "Topik yang perlu diulang" })).toBeVisible();
  await expect(page.getByText(module.quiz[0].question)).toBeVisible();

  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "Ekspor progres JSON" }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("cybersec-academy-progress.json");
  const downloadPath = await download.path();
  expect(downloadPath).toBeTruthy();
  const exported = JSON.parse(await readFile(downloadPath!, "utf8"));
  expect(exported.completed).toContain(module.slug);
});

test("serious and critical axe violations are absent on every public route", async ({
  page,
}) => {
  const axeSource = await readFile(
    resolve(process.cwd(), "node_modules/axe-core/axe.min.js"),
    "utf8",
  );
  const pages = ["/", "/modules", "/lab", "/progres", ...MODULES.map((m) => `/modules/${m.slug}`)];

  for (const route of pages) {
    await page.goto(route, { waitUntil: "networkidle" });
    await page.addStyleTag({
      content:
        "*,*::before,*::after{animation:none!important;transition:none!important;}",
    });
    await page.addScriptTag({ content: axeSource });
    const violations = await page.evaluate(async () => {
      type Violation = {
        id: string;
        impact: string | null;
        help: string;
        nodes: { target: string[]; html: string }[];
      };
      const axe = (
        window as unknown as {
          axe: {
            run: (
              root: Document,
              options: unknown,
            ) => Promise<{ violations: Violation[] }>;
          };
        }
      ).axe;
      const result = await axe.run(document, {
        runOnly: {
          type: "tag",
          values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
        },
      });
      return result.violations
        .filter(
          (violation) =>
            violation.impact === "serious" || violation.impact === "critical",
        )
        .map((violation) => ({
          id: violation.id,
          impact: violation.impact,
          help: violation.help,
          nodes: violation.nodes.slice(0, 4),
        }));
    });
    expect(violations, `${route}\n${JSON.stringify(violations, null, 2)}`).toEqual(
      [],
    );
  }
});

test("mobile menu, responsive overflow, practice, and progress work on narrow screens", async ({
  browser,
}) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();

  for (const route of ["/", `/modules/${MODULES[5].slug}`, "/progres", "/lab"]) {
    await page.goto(route, { waitUntil: "networkidle" });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow, route).toBeLessThanOrEqual(1);
  }

  await page.goto("/", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Buka menu" }).click();
  await page
    .getByRole("navigation", { name: "Navigasi seluler" })
    .getByRole("link", { name: "Modul" })
    .click();
  await page.waitForURL("**/modules");

  await context.close();
});

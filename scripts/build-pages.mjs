import { execFileSync, spawnSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";

function getRepository() {
  if (process.env.GITHUB_REPOSITORY) {
    return process.env.GITHUB_REPOSITORY;
  }

  try {
    const remote = execFileSync("git", ["config", "--get", "remote.origin.url"], {
      encoding: "utf8",
    }).trim();
    const match = remote.match(
      /github\.com[:/]([^/]+)\/([^/]+?)(?:\.git)?$/,
    );

    if (match) {
      return `${match[1]}/${match[2]}`;
    }
  } catch {
    // Pesan di bawah memberi instruksi yang lebih jelas.
  }

  throw new Error(
    "Remote GitHub tidak ditemukan. Tambahkan origin atau set GITHUB_REPOSITORY=owner/repo.",
  );
}

const repository = getRepository();
const [owner, repo] = repository.split("/");
const isUserSite = repo.toLowerCase() === `${owner.toLowerCase()}.github.io`;
const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  `https://${owner}.github.io${isUserSite ? "" : `/${repo}`}`
).replace(/\/$/, "");

const env = {
  ...process.env,
  GITHUB_PAGES: "true",
  GITHUB_REPOSITORY: repository,
  NEXT_PUBLIC_SITE_URL: siteUrl,
};

const nextBin = resolve("node_modules/next/dist/bin/next");
const build = spawnSync(process.execPath, [nextBin, "build"], {
  stdio: "inherit",
  env,
  shell: false,
});

if (build.status !== 0) {
  process.exit(build.status ?? 1);
}

writeFileSync(resolve("out", ".nojekyll"), "");
console.log(`\nStatic export siap untuk ${siteUrl}`);

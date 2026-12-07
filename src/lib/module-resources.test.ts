import { describe, expect, it } from "vitest";
import { MODULES } from "@/lib/modules";
import {
  MODULE_REFERENCES,
  PRACTICAL_CHECKPOINTS,
} from "@/lib/module-resources";

const slugs = MODULES.map((module) => module.slug).sort();

describe("per-module enrichment", () => {
  it("provides at least two secure official references for every module", () => {
    expect(Object.keys(MODULE_REFERENCES).sort()).toEqual(slugs);
    for (const slug of slugs) {
      const references = MODULE_REFERENCES[slug];
      expect(references.length, slug).toBeGreaterThanOrEqual(2);
      const urls = new Set<string>();
      for (const reference of references) {
        expect(reference.title.trim(), slug).not.toBe("");
        expect(reference.publisher.trim(), slug).not.toBe("");
        const url = new URL(reference.url);
        expect(url.protocol, `${slug}: ${reference.url}`).toBe("https:");
        expect(urls.has(url.toString()), slug).toBe(false);
        urls.add(url.toString());
      }
    }
  });

  it("provides a safe scenario, practical steps, evidence, cleanup, and scope", () => {
    expect(Object.keys(PRACTICAL_CHECKPOINTS).sort()).toEqual(slugs);
    for (const slug of slugs) {
      const checkpoint = PRACTICAL_CHECKPOINTS[slug];
      expect(checkpoint.title.trim(), slug).not.toBe("");
      expect(checkpoint.scenario.trim(), slug).not.toBe("");
      expect(checkpoint.steps.length, slug).toBeGreaterThanOrEqual(3);
      expect(checkpoint.steps.every((step) => step.trim()), slug).toBe(true);
      expect(checkpoint.evidence.trim(), slug).not.toBe("");
      expect(checkpoint.cleanup.trim(), slug).not.toBe("");
      expect(checkpoint.safety.trim(), slug).not.toBe("");
    }
  });
});

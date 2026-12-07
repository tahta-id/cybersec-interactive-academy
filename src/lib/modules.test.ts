import { describe, expect, it } from "vitest";
import { LEVELS, MODULES, TOTAL_QUIZ_QUESTIONS } from "@/lib/modules";

describe("curriculum integrity", () => {
  it("contains 12 ordered modules across three levels", () => {
    expect(MODULES).toHaveLength(12);
    expect(LEVELS.map((level) => level.name)).toEqual([
      "Pemula",
      "Menengah",
      "Mahir",
    ]);
    expect(new Set(MODULES.map((module) => module.slug)).size).toBe(12);
    expect(MODULES.map((module) => module.order)).toEqual(
      Array.from({ length: 12 }, (_, index) => index + 1),
    );
    expect(new Set(MODULES.map((module) => module.level))).toEqual(
      new Set(["Pemula", "Menengah", "Mahir"]),
    );
  });

  it("has four valid questions, options, answers, and explanations per module", () => {
    expect(TOTAL_QUIZ_QUESTIONS).toBe(48);
    for (const module of MODULES) {
      expect(module.quiz, module.slug).toHaveLength(4);
      expect(module.objectives.length, module.slug).toBeGreaterThan(0);
      for (const question of module.quiz) {
        expect(question.question.trim(), module.slug).not.toBe("");
        expect(question.options.length, module.slug).toBeGreaterThanOrEqual(2);
        expect(question.options.every((option) => option.trim())).toBe(true);
        expect(question.correctIndex, module.slug).toBeGreaterThanOrEqual(0);
        expect(question.correctIndex, module.slug).toBeLessThan(
          question.options.length,
        );
        expect(question.explanation.trim(), module.slug).not.toBe("");
      }
    }
  });
});

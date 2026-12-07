import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  completeModule,
  emptyProgress,
  readProgress,
  recordQuizAttempt,
  resetProgress,
  writeProgress,
} from "@/lib/progress";

function createStorage() {
  const values = new Map<string, string>();
  return {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => values.set(key, value),
    removeItem: (key: string) => values.delete(key),
    clear: () => values.clear(),
    key: (index: number) => [...values.keys()][index] ?? null,
    get length() {
      return values.size;
    },
  };
}

let storage: ReturnType<typeof createStorage>;
let dispatchEvent: ReturnType<typeof vi.fn>;

beforeEach(() => {
  storage = createStorage();
  dispatchEvent = vi.fn();
  vi.stubGlobal("window", { localStorage: storage, dispatchEvent });
});

describe("progress", () => {
  it("returns empty progress when no data exists", () => {
    expect(readProgress()).toEqual(emptyProgress());
  });

  it("reads older v1 data without attempts or missed-question history", () => {
    storage.setItem(
      "cybersec-academy:progress:v1",
      JSON.stringify({ completed: ["01"], scores: {} }),
    );
    expect(readProgress()).toEqual({
      ...emptyProgress(),
      completed: ["01"],
    });
  });

  it("rejects invalid progress and invalid optional history", () => {
    storage.setItem("cybersec-academy:progress:v1", "not-json");
    expect(readProgress()).toEqual(emptyProgress());

    storage.setItem(
      "cybersec-academy:progress:v1",
      JSON.stringify({
        completed: ["01"],
        scores: {},
        attempts: { "01": "many" },
        missedQuestionCounts: { "01": { "0": "wrong" } },
      }),
    );
    expect(readProgress()).toEqual({ ...emptyProgress(), completed: ["01"] });
  });

  it("writes, reads, removes duplicate modules, and resets progress", () => {
    writeProgress({
      ...emptyProgress(),
      completed: ["01", "01", "02"],
    });
    expect(readProgress().completed).toEqual(["01", "02"]);
    expect(dispatchEvent).toHaveBeenCalled();

    resetProgress();
    expect(readProgress()).toEqual(emptyProgress());
  });

  it("records attempts and missed-question counts without clearing history", () => {
    recordQuizAttempt("01", [1, 2]);
    recordQuizAttempt("01", [1]);
    const progress = recordQuizAttempt("01", []);

    expect(progress.attempts["01"]).toBe(3);
    expect(progress.missedQuestionCounts["01"]).toEqual({ "1": 2, "2": 1 });
  });

  it("ignores invalid question indexes", () => {
    const progress = recordQuizAttempt("01", [-1, 1.5, Number.NaN, 0]);
    expect(progress.missedQuestionCounts["01"]).toEqual({ "0": 1 });
  });

  it("completes a module once while retaining score and learning history", () => {
    recordQuizAttempt("01", [0]);
    completeModule("01", 4, 4);
    const progress = completeModule("01", 4, 4);

    expect(progress.completed.filter((item) => item === "01")).toHaveLength(1);
    expect(progress.scores["01"]).toMatchObject({ correct: 4, total: 4 });
    expect(progress.attempts["01"]).toBe(1);
    expect(progress.missedQuestionCounts["01"]["0"]).toBe(1);
  });
});

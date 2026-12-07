export const PROGRESS_KEY = "cybersec-academy:progress:v1";
export const PROGRESS_EVENT = "cybersec-academy:progress";

export interface QuizScore {
  correct: number;
  total: number;
  completedAt: string;
}

export type QuizAttemptCounts = Record<string, number>;
export type MissedQuestionCounts = Record<string, Record<string, number>>;

export interface ProgressState {
  completed: string[];
  scores: Record<string, QuizScore>;
  attempts: QuizAttemptCounts;
  missedQuestionCounts: MissedQuestionCounts;
}

export function emptyProgress(): ProgressState {
  return {
    completed: [],
    scores: {},
    attempts: {},
    missedQuestionCounts: {},
  };
}

function isNumberRecord(value: unknown): value is Record<string, number> {
  return (
    !!value &&
    typeof value === "object" &&
    Object.values(value).every(
      (item) => typeof item === "number" && Number.isFinite(item),
    )
  );
}

function isMissedQuestionCounts(value: unknown): value is MissedQuestionCounts {
  return (
    !!value &&
    typeof value === "object" &&
    Object.values(value).every((item) => isNumberRecord(item))
  );
}

function isProgressState(value: unknown): value is Partial<ProgressState> & {
  completed: string[];
  scores: Record<string, QuizScore>;
} {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Partial<ProgressState>;
  return (
    Array.isArray(candidate.completed) &&
    candidate.completed.every((item) => typeof item === "string") &&
    typeof candidate.scores === "object" &&
    candidate.scores !== null
  );
}

export function readProgress(): ProgressState {
  if (typeof window === "undefined") {
    return emptyProgress();
  }

  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY);
    if (!raw) return emptyProgress();
    const parsed: unknown = JSON.parse(raw);
    if (!isProgressState(parsed)) return emptyProgress();
    return {
      completed: Array.from(new Set(parsed.completed)),
      scores: parsed.scores,
      attempts: isNumberRecord(parsed.attempts) ? parsed.attempts : {},
      missedQuestionCounts: isMissedQuestionCounts(parsed.missedQuestionCounts)
        ? parsed.missedQuestionCounts
        : {},
    };
  } catch {
    return emptyProgress();
  }
}

function notifyProgress(): void {
  window.dispatchEvent(new CustomEvent(PROGRESS_EVENT));
}

export function writeProgress(state: ProgressState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(state));
    notifyProgress();
  } catch {
    // Penyimpanan browser bisa penuh atau diblokir; aplikasi tetap berjalan.
  }
}

export function recordQuizAttempt(
  moduleId: string,
  incorrectIndexes: number[],
): ProgressState {
  const current = readProgress();
  const moduleMissed = { ...(current.missedQuestionCounts[moduleId] ?? {}) };

  for (const index of incorrectIndexes) {
    if (!Number.isInteger(index) || index < 0) continue;
    const key = String(index);
    moduleMissed[key] = (moduleMissed[key] ?? 0) + 1;
  }

  const next: ProgressState = {
    ...current,
    attempts: {
      ...current.attempts,
      [moduleId]: (current.attempts[moduleId] ?? 0) + 1,
    },
    missedQuestionCounts: {
      ...current.missedQuestionCounts,
      [moduleId]: moduleMissed,
    },
  };
  writeProgress(next);
  return next;
}

export function completeModule(
  moduleId: string,
  correct: number,
  total: number,
): ProgressState {
  const current = readProgress();
  const alreadyCompleted = current.completed.includes(moduleId);
  const next: ProgressState = {
    ...current,
    completed: alreadyCompleted
      ? current.completed
      : [...current.completed, moduleId],
    scores: {
      ...current.scores,
      [moduleId]: {
        correct,
        total,
        completedAt:
          current.scores[moduleId]?.completedAt ?? new Date().toISOString(),
      },
    },
  };
  writeProgress(next);
  return next;
}

export function resetProgress(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(PROGRESS_KEY);
    notifyProgress();
  } catch {
    // Abaikan kegagalan penyimpanan.
  }
}

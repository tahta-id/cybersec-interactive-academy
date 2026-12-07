export const PROGRESS_KEY = "cybersec-academy:progress:v1";
export const PROGRESS_EVENT = "cybersec-academy:progress";

export interface QuizScore {
  correct: number;
  total: number;
  completedAt: string;
}

export interface ProgressState {
  completed: string[];
  scores: Record<string, QuizScore>;
}

export function emptyProgress(): ProgressState {
  return { completed: [], scores: {} };
}

function isProgressState(value: unknown): value is ProgressState {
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

export function completeModule(
  moduleId: string,
  correct: number,
  total: number,
): ProgressState {
  const current = readProgress();
  const alreadyCompleted = current.completed.includes(moduleId);
  const next: ProgressState = {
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

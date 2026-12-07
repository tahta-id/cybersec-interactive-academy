"use client";

import { useEffect, useState } from "react";
import {
  emptyProgress,
  PROGRESS_EVENT,
  readProgress,
  type ProgressState,
} from "@/lib/progress";

const FALLBACK: ProgressState = emptyProgress();

export function useProgress() {
  const [progress, setProgress] = useState<ProgressState>(FALLBACK);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const sync = () => {
      setProgress(readProgress());
      setReady(true);
    };

    sync();
    window.addEventListener(PROGRESS_EVENT, sync);
    window.addEventListener("storage", sync);

    return () => {
      window.removeEventListener(PROGRESS_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return {
    progress,
    ready,
    isCompleted: (slug: string) => progress.completed.includes(slug),
    completedCount: progress.completed.length,
  };
}

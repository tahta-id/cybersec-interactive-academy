"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Info,
  LockKeyhole,
  RotateCcw,
  Trophy,
  XCircle,
} from "lucide-react";
import { useProgress } from "@/hooks/useProgress";
import type { QuizQuestion } from "@/lib/modules";
import { completeModule, recordQuizAttempt } from "@/lib/progress";
import { cn, padNumber } from "@/lib/utils";

interface ModuleQuizProps {
  moduleId: string;
  questions: QuizQuestion[];
  nextModule?: { href: string; title: string } | null;
}

const OPTION_LETTERS = ["A", "B", "C", "D", "E"];

export function ModuleQuiz({
  moduleId,
  questions,
  nextModule,
}: ModuleQuizProps) {
  const [selected, setSelected] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [justPassed, setJustPassed] = useState(false);
  const { isCompleted, ready } = useProgress();

  const previouslyCompleted = ready && isCompleted(moduleId);
  const answeredCount = Object.keys(selected).length;
  const allAnswered = answeredCount === questions.length;
  const score = questions.reduce(
    (total, question, index) =>
      total + (selected[index] === question.correctIndex ? 1 : 0),
    0,
  );
  const passed = score === questions.length;
  const answeredPercent = Math.round((answeredCount / questions.length) * 100);

  function handleSubmit() {
    if (!allAnswered || submitted) return;
    setSubmitted(true);
    const incorrectIndexes = questions.flatMap((question, index) =>
      selected[index] === question.correctIndex ? [] : [index],
    );
    recordQuizAttempt(moduleId, incorrectIndexes);
    if (passed) {
      completeModule(moduleId, score, questions.length);
      setJustPassed(!previouslyCompleted);
    }
  }

  function handleRetry() {
    setSelected({});
    setSubmitted(false);
    setJustPassed(false);
  }

  return (
    <section
      id="kuis"
      className="mt-14 scroll-mt-28"
      aria-labelledby="quiz-heading"
    >
      <div className="overflow-hidden rounded-2xl border border-white/[0.09] bg-ink-900/60">
        <div className="border-b border-white/[0.07] px-5 py-5 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="eyebrow">
                <span className="h-px w-5 bg-emerald-400/60" aria-hidden="true" />
                Evaluasi modul
              </p>
              <h2
                id="quiz-heading"
                className="mt-3 font-display text-2xl font-semibold tracking-tight text-white"
              >
                Uji pemahamanmu
              </h2>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-slate-400">
                Jawab seluruh pertanyaan dengan benar untuk menandai modul ini
                selesai. Pembahasan muncul setelah jawaban diperiksa.
              </p>
            </div>
            <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-amber-400/20 bg-amber-400/[0.05] px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-amber-300">
              <Trophy className="h-3 w-3" />
              Passing score 100%
            </span>
          </div>

          {previouslyCompleted && !submitted ? (
            <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-emerald-400/20 bg-emerald-400/[0.045] px-3.5 py-2.5">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-300" />
              <p className="text-[11.5px] leading-relaxed text-emerald-100/75">
                Modul ini sudah tercatat selesai di browser ini. Kamu tetap bisa
                mengulang kuis kapan saja.
              </p>
            </div>
          ) : null}

          <div className="mt-5 flex items-center gap-3">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-teal-300 transition-all duration-500"
                style={{ width: `${submitted ? 100 : answeredPercent}%` }}
              />
            </div>
            <span className="shrink-0 font-mono text-[10px] text-slate-500">
              {submitted ? questions.length : answeredCount}/{questions.length}{" "}
              terjawab
            </span>
          </div>
        </div>

        <div className="space-y-7 px-5 py-6 sm:px-6">
          {questions.map((question, questionIndex) => {
            const selectedIndex = selected[questionIndex];

            return (
              <div key={questionIndex}>
                <div className="flex gap-3">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md border border-white/[0.09] bg-white/[0.03] font-mono text-[10px] text-slate-500">
                    {padNumber(questionIndex + 1)}
                  </span>
                  <p className="text-sm font-medium leading-relaxed text-slate-100">
                    {question.question}
                  </p>
                </div>

                <div className="mt-4 space-y-2 sm:pl-9">
                  {question.options.map((option, optionIndex) => {
                    const isSelected = selectedIndex === optionIndex;
                    const isCorrectOption = question.correctIndex === optionIndex;
                    const showCorrect = submitted && isCorrectOption;
                    const showWrong =
                      submitted && isSelected && !isCorrectOption;

                    return (
                      <label
                        key={optionIndex}
                        className={cn(
                          "flex items-start gap-3 rounded-lg border px-3.5 py-3 transition focus-within:ring-2 focus-within:ring-emerald-400/25",
                          !submitted && "cursor-pointer",
                          showCorrect &&
                            "border-emerald-400/30 bg-emerald-400/[0.06]",
                          showWrong && "border-rose-400/30 bg-rose-400/[0.055]",
                          submitted &&
                            !showCorrect &&
                            !showWrong &&
                            "border-white/[0.05] opacity-55",
                          !submitted &&
                            isSelected &&
                            "border-emerald-400/40 bg-emerald-400/[0.05]",
                          !submitted &&
                            !isSelected &&
                            "border-white/[0.07] bg-white/[0.015] hover:border-white/20 hover:bg-white/[0.03]",
                        )}
                      >
                        <input
                          type="radio"
                          name={`quiz-${moduleId}-${questionIndex}`}
                          value={optionIndex}
                          checked={isSelected}
                          disabled={submitted}
                          onChange={() =>
                            setSelected((current) => ({
                              ...current,
                              [questionIndex]: optionIndex,
                            }))
                          }
                          className="sr-only"
                        />
                        <span
                          className={cn(
                            "mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full border transition",
                            !submitted && isSelected
                              ? "border-emerald-400"
                              : "border-slate-600",
                            showCorrect && "border-emerald-400",
                            showWrong && "border-rose-400",
                          )}
                          aria-hidden="true"
                        >
                          {(isSelected || showCorrect) && (
                            <span
                              className={cn(
                                "h-1.5 w-1.5 rounded-full",
                                showWrong
                                  ? "bg-rose-400"
                                  : showCorrect
                                    ? "bg-emerald-400"
                                    : "bg-emerald-400",
                              )}
                            />
                          )}
                        </span>
                        <span className="font-mono text-[10px] font-medium text-slate-600">
                          {OPTION_LETTERS[optionIndex]}
                        </span>
                        <span className="flex-1 text-[12.5px] leading-relaxed text-slate-300">
                          {option}
                        </span>
                        {showCorrect ? (
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                        ) : null}
                        {showWrong ? (
                          <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-400" />
                        ) : null}
                      </label>
                    );
                  })}
                </div>

                {submitted ? (
                  <div
                    className={cn(
                      "mt-2.5 flex items-start gap-2.5 rounded-lg border px-3.5 py-3 sm:ml-9",
                      selectedIndex === question.correctIndex
                        ? "border-white/[0.06] bg-white/[0.02]"
                        : "border-rose-400/10 bg-rose-400/[0.025]",
                    )}
                  >
                    <Info
                      className={cn(
                        "mt-0.5 h-3.5 w-3.5 shrink-0",
                        selectedIndex === question.correctIndex
                          ? "text-emerald-400/80"
                          : "text-rose-300/80",
                      )}
                    />
                    <p className="text-[11.5px] leading-relaxed text-slate-400">
                      <span className="font-semibold text-slate-300">
                        Pembahasan:{" "}
                      </span>
                      {question.explanation}
                    </p>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>

        <div className="border-t border-white/[0.07] bg-white/[0.012] px-5 py-4 sm:px-6">
          {submitted ? (
            <div
              className={cn(
                "mb-4 flex flex-col gap-3 rounded-xl border px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between",
                passed
                  ? "border-emerald-400/25 bg-emerald-400/[0.055]"
                  : "border-rose-400/20 bg-rose-400/[0.045]",
              )}
              aria-live="polite"
            >
              <div className="flex items-start gap-3">
                {passed ? (
                  <Trophy className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                ) : (
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
                )}
                <div>
                  <p
                    className={cn(
                      "text-[13px] font-semibold",
                      passed ? "text-emerald-200" : "text-rose-200",
                    )}
                  >
                    {passed
                      ? "Lulus — modul selesai."
                      : `Belum lulus — skor ${score}/${questions.length}.`}
                  </p>
                  <p className="mt-1 text-[11.5px] leading-relaxed text-slate-400">
                    {passed
                      ? justPassed
                        ? "Progres tersimpan di browser ini. Lanjutkan ke modul berikutnya saat kamu siap."
                        : "Skor sempurna. Modul ini sudah tercatat selesai sebelumnya."
                      : "Semua jawaban harus benar. Pelajari pembahasan di atas, lalu ulangi kuis."}
                  </p>
                </div>
              </div>
              {passed && nextModule ? (
                <Link
                  href={nextModule.href}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-emerald-400 px-4 py-2.5 text-[12px] font-semibold text-emerald-950 transition hover:bg-emerald-300"
                >
                  Modul berikutnya
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              ) : passed ? (
                <Link
                  href="/progres"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-emerald-400 px-4 py-2.5 text-[12px] font-semibold text-emerald-950 transition hover:bg-emerald-300"
                >
                  Lihat dasbor progres
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              ) : null}
            </div>
          ) : null}

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="inline-flex items-center gap-1.5 text-[10.5px] text-slate-500">
              <LockKeyhole className="h-3 w-3" />
              Progres disimpan lokal di browser, tanpa akun.
            </p>
            {!submitted ? (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={!allAnswered}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-400 px-5 py-2.5 text-[12.5px] font-semibold text-emerald-950 transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:bg-white/[0.06] disabled:text-slate-500"
              >
                Periksa jawaban
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleRetry}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/[0.1] bg-white/[0.03] px-4 py-2.5 text-[12px] font-medium text-slate-200 transition hover:border-emerald-400/30 hover:text-emerald-200"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Ulangi kuis
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

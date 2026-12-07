"use client";

import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Circle,
  Clock3,
  ListChecks,
  ShieldAlert,
} from "lucide-react";
import { useProgress } from "@/hooks/useProgress";
import {
  LEVEL_ACCENTS,
  getLevelInfo,
  type AcademyModule,
  type LevelName,
} from "@/lib/modules";
import { cn, padNumber } from "@/lib/utils";

export function ModuleSidebar({
  currentSlug,
  level,
  modules,
  quizCount,
  duration,
}: {
  currentSlug: string;
  level: LevelName;
  modules: AcademyModule[];
  quizCount: number;
  duration: string;
}) {
  const { progress, isCompleted } = useProgress();
  const completed = isCompleted(currentSlug);
  const score = progress.scores[currentSlug];
  const info = getLevelInfo(level);
  const accent = LEVEL_ACCENTS[info.accent];
  const completedInLevel = modules.filter((module) =>
    progress.completed.includes(module.slug),
  ).length;

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-white/[0.08] bg-ink-900/70 p-4 backdrop-blur-sm">
        <div className="flex items-center justify-between gap-2">
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-slate-500">
            Status modul
          </p>
          {completed ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/25 bg-emerald-400/[0.07] px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-wider text-emerald-300">
              <CheckCircle2 className="h-2.5 w-2.5" />
              Selesai
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-wider text-slate-500">
              <Circle className="h-2 w-2" />
              Belum
            </span>
          )}
        </div>

        <p className="mt-3 text-sm font-semibold text-white">
          {completed ? "Modul sudah tuntas." : "Selesaikan kuis modul."}
        </p>
        <p className="mt-1.5 text-[11px] leading-relaxed text-slate-400">
          {completed
            ? `Skor ${score?.correct ?? quizCount}/${score?.total ?? quizCount} · tersimpan di browser ini.`
            : `Jawab ${quizCount} pertanyaan dengan benar untuk mengunci progres modul ini.`}
        </p>

        <a
          href="#kuis"
          className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-lg border border-emerald-400/25 bg-emerald-400/[0.07] px-3 py-2 font-mono text-[10.5px] font-medium text-emerald-200 transition hover:bg-emerald-400/[0.12]"
        >
          {completed ? "Lihat evaluasi" : "Kerjakan kuis"}
          <ArrowRight className="h-3 w-3" />
        </a>

        <div className="mt-4 grid grid-cols-2 gap-2 border-t border-white/[0.06] pt-3">
          <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
            <Clock3 className="h-3 w-3 text-slate-600" />
            {duration}
          </div>
          <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
            <ListChecks className="h-3 w-3 text-slate-600" />
            {quizCount} soal
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-white/[0.08] bg-ink-900/70 p-4 backdrop-blur-sm">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className={cn("h-1.5 w-1.5 rounded-full", accent.dot)} />
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-slate-400">
              Jalur {level}
            </p>
          </div>
          <span className="font-mono text-[9px] text-slate-500">
            {completedInLevel}/{modules.length}
          </span>
        </div>

        <div className="mt-2.5 h-1 overflow-hidden rounded-full bg-white/[0.06]">
          <div
            className={cn(
              "h-full rounded-full bg-gradient-to-r transition-all duration-700",
              accent.gradient,
            )}
            style={{ width: `${(completedInLevel / modules.length) * 100}%` }}
          />
        </div>

        <ul className="mt-3 space-y-0.5">
          {modules.map((module) => {
            const isDone = progress.completed.includes(module.slug);
            const isCurrent = module.slug === currentSlug;

            return (
              <li key={module.slug}>
                <Link
                  href={`/modules/${module.slug}`}
                  aria-current={isCurrent ? "page" : undefined}
                  className={cn(
                    "flex items-center gap-2.5 rounded-lg px-2 py-2 text-[11.5px] leading-snug transition",
                    isCurrent
                      ? "bg-white/[0.055] text-slate-100"
                      : "text-slate-400 hover:bg-white/[0.035] hover:text-slate-200",
                  )}
                >
                  <span
                    className={cn(
                      "font-mono text-[9px]",
                      isCurrent ? accent.text : "text-slate-600",
                    )}
                  >
                    {padNumber(module.order)}
                  </span>
                  <span className="line-clamp-2 flex-1">{module.shortTitle}</span>
                  {isDone ? (
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                  ) : isCurrent ? (
                    <span
                      className={cn(
                        "h-1.5 w-1.5 shrink-0 rounded-full",
                        accent.dot,
                      )}
                    />
                  ) : (
                    <Circle className="h-3 w-3 shrink-0 text-slate-700" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <Link
          href="/modules"
          className="mt-3 flex items-center justify-between border-t border-white/[0.06] pt-3 text-[10.5px] text-slate-500 transition hover:text-emerald-300"
        >
          Lihat semua modul
          <ArrowRight className="h-3 w-3" />
        </Link>
      </div>

      <div className="rounded-xl border border-amber-400/15 bg-amber-400/[0.025] p-3.5">
        <p className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-amber-200/80">
          <ShieldAlert className="h-3 w-3" />
          Catatan etika
        </p>
        <p className="mt-1.5 text-[10.5px] leading-relaxed text-slate-500">
          Praktikkan teknik pada lab lokal atau sistem dengan izin tertulis.
          Materi ini berorientasi defensif.
        </p>
      </div>
    </div>
  );
}

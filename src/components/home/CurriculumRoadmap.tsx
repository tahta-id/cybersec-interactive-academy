"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Gauge,
} from "lucide-react";
import { ProgressRing } from "@/components/ui/ProgressRing";
import { useProgress } from "@/hooks/useProgress";
import {
  LEVELS,
  LEVEL_ACCENTS,
  MODULES,
  getModulesByLevel,
} from "@/lib/modules";
import { cn, formatMinutes, padNumber } from "@/lib/utils";

export function CurriculumRoadmap() {
  const { progress, completedCount, ready } = useProgress();
  const percent = Math.round((completedCount / MODULES.length) * 100);

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 rounded-xl border border-white/[0.08] bg-ink-900/50 px-4 py-3.5 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2.5">
          <Gauge className="h-4 w-4 text-emerald-400/80" />
          <span className="text-[11.5px] font-medium text-slate-300">
            Progres keseluruhan
          </span>
          <span className="font-mono text-[10px] text-slate-500">
            {ready ? completedCount : 0}/{MODULES.length}
          </span>
        </div>
        <div className="flex flex-1 items-center gap-3 sm:justify-end">
          <div className="h-1.5 w-full max-w-[220px] overflow-hidden rounded-full bg-white/[0.06]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-teal-300 transition-all duration-700"
              style={{ width: `${percent}%` }}
            />
          </div>
          <ProgressRing value={percent} size={28} strokeWidth={2.5} />
          <Link
            href="/progres"
            className="group inline-flex items-center gap-1 font-mono text-[10px] text-slate-500 transition hover:text-emerald-300"
          >
            dasbor
            <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>

      {LEVELS.map((level) => {
        const modules = getModulesByLevel(level.name);
        const accent = LEVEL_ACCENTS[level.accent];
        const completedInLevel = modules.filter((module) =>
          progress.completed.includes(module.slug),
        ).length;
        const totalMinutes = modules.reduce(
          (total, module) => total + module.minutes,
          0,
        );

        return (
          <section
            key={level.name}
            className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-900/55"
          >
            <div
              className={cn(
                "absolute inset-x-0 top-0 h-px bg-gradient-to-r opacity-70",
                accent.gradient,
              )}
              aria-hidden="true"
            />

            <div className="grid lg:grid-cols-[300px_minmax(0,1fr)]">
              <div
                className={cn(
                  "relative border-b border-white/[0.06] p-6 lg:border-b-0 lg:border-r sm:p-7",
                  accent.soft,
                )}
              >
                <div className="flex items-center gap-2">
                  <span className={cn("h-1.5 w-1.5 rounded-full", accent.dot)} />
                  <span
                    className={cn(
                      "font-mono text-[10px] font-semibold uppercase tracking-[0.2em]",
                      accent.text,
                    )}
                  >
                    {level.kicker}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-[22px] font-semibold tracking-tight text-white">
                  {level.name}
                </h3>
                <p className="mt-1 text-[13px] font-medium text-slate-300">
                  {level.tagline}
                </p>
                <p className="mt-3 text-[11.5px] leading-relaxed text-slate-500">
                  {level.description}
                </p>

                <ul className="mt-4 space-y-2">
                  {level.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-start gap-2 text-[10.5px] leading-relaxed text-slate-400"
                    >
                      <CheckCircle2
                        className={cn("mt-0.5 h-3 w-3 shrink-0", accent.text)}
                      />
                      {outcome}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-white/[0.06] pt-4 font-mono text-[9.5px] text-slate-600">
                  <span>{modules.length} modul</span>
                  <span>·</span>
                  <span>{formatMinutes(totalMinutes)}</span>
                  <span>·</span>
                  <span className={accent.text}>
                    {ready ? completedInLevel : 0}/{modules.length} selesai
                  </span>
                </div>
              </div>

              <div className="divide-y divide-white/[0.055]">
                {modules.map((module) => {
                  const isDone = progress.completed.includes(module.slug);

                  return (
                    <Link
                      key={module.slug}
                      href={`/modules/${module.slug}`}
                      className="group/row flex items-start gap-4 px-5 py-[18px] transition-colors hover:bg-white/[0.025] sm:px-6"
                    >
                      <span className="mt-0.5 w-6 shrink-0 font-mono text-[10px] text-slate-600 transition group-hover/row:text-slate-400">
                        {padNumber(module.order)}
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-3">
                          <h4 className="text-[13.5px] font-medium leading-snug text-slate-200 transition group-hover/row:text-white">
                            {module.title}
                          </h4>
                          {isDone ? (
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                          ) : null}
                        </div>
                        <p className="mt-1 line-clamp-1 text-[11.5px] leading-relaxed text-slate-500 sm:line-clamp-2">
                          {module.summary}
                        </p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {module.topics.slice(0, 3).map((topic) => (
                            <span
                              key={topic}
                              className="rounded border border-white/[0.06] bg-white/[0.02] px-1.5 py-0.5 font-mono text-[8.5px] text-slate-500"
                            >
                              {topic}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex shrink-0 flex-col items-end gap-2.5">
                        <span className="font-mono text-[9.5px] text-slate-600">
                          {module.duration}
                        </span>
                        <span className="grid h-6 w-6 place-items-center rounded-full border border-white/[0.07] text-slate-600 transition group-hover/row:border-emerald-400/30 group-hover/row:bg-emerald-400/[0.06] group-hover/row:text-emerald-300">
                          <ArrowRight className="h-3 w-3" />
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}

"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  Layers,
  ShieldCheck,
  Trophy,
} from "lucide-react";
import { LevelBadge } from "@/components/ui/LevelBadge";
import { ProgressRing } from "@/components/ui/ProgressRing";
import { useProgress } from "@/hooks/useProgress";
import {
  LEVELS,
  LEVEL_ACCENTS,
  MODULES,
  getModulesByLevel,
} from "@/lib/modules";
import { cn, formatMinutes } from "@/lib/utils";

export function ProgressSnapshot() {
  const { progress, completedCount, ready } = useProgress();
  const percent = Math.round((completedCount / MODULES.length) * 100);
  const completedMinutes = MODULES.filter((module) =>
    progress.completed.includes(module.slug),
  ).reduce((total, module) => total + module.minutes, 0);
  const levelsDone = LEVELS.filter((level) =>
    getModulesByLevel(level.name).every((module) =>
      progress.completed.includes(module.slug),
    ),
  ).length;
  const nextModule =
    MODULES.find((module) => !progress.completed.includes(module.slug)) ?? null;

  return (
    <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-900/60">
      <div className="grid lg:grid-cols-[1.25fr_1fr]">
        <div className="p-6 sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-md">
              <p className="eyebrow">
                <span className="h-px w-5 bg-emerald-400/60" aria-hidden="true" />
                Ruang progres
              </p>
              <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-white sm:text-[1.7rem]">
                Belajar tanpa kehilangan jejak.
              </h3>
              <p className="mt-2.5 text-[13px] leading-relaxed text-slate-400">
                Kuis yang lulus otomatis menandai modul selesai. Semua progres
                tersimpan di browser ini — tanpa akun, tanpa server.
              </p>
            </div>
            <ProgressRing
              value={percent}
              size={96}
              strokeWidth={6}
              className="shrink-0"
            >
              <div className="text-center">
                <span className="block font-display text-[22px] font-semibold leading-none text-white">
                  {percent}%
                </span>
                <span className="mt-1 block font-mono text-[8px] uppercase tracking-wider text-slate-500">
                  selesai
                </span>
              </div>
            </ProgressRing>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-2.5">
            {[
              {
                icon: Layers,
                value: `${ready ? completedCount : 0}/${MODULES.length}`,
                label: "Modul",
              },
              {
                icon: Clock3,
                value: formatMinutes(completedMinutes),
                label: "Materi tuntas",
              },
              {
                icon: Trophy,
                value: `${levelsDone}/3`,
                label: "Level",
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-3.5 py-3"
              >
                <stat.icon className="h-3.5 w-3.5 text-slate-500" />
                <p className="mt-2 font-display text-[15px] font-semibold text-white">
                  {stat.value}
                </p>
                <p className="mt-0.5 font-mono text-[8.5px] uppercase tracking-wider text-slate-600">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 space-y-3">
            {LEVELS.map((level) => {
              const modules = getModulesByLevel(level.name);
              const done = modules.filter((module) =>
                progress.completed.includes(module.slug),
              ).length;
              const accent = LEVEL_ACCENTS[level.accent];
              const levelPercent = Math.round((done / modules.length) * 100);

              return (
                <div key={level.name}>
                  <div className="flex items-center justify-between text-[10.5px]">
                    <span className="flex items-center gap-2 text-slate-400">
                      <span className={cn("h-1 w-1 rounded-full", accent.dot)} />
                      {level.name}
                    </span>
                    <span className="font-mono text-slate-600">
                      {ready ? done : 0}/{modules.length}
                    </span>
                  </div>
                  <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/[0.05]">
                    <div
                      className={cn(
                        "h-full rounded-full bg-gradient-to-r transition-all duration-700",
                        accent.gradient,
                      )}
                      style={{ width: `${levelPercent}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col border-t border-white/[0.07] bg-[#071019]/80 p-6 sm:p-8 lg:border-l lg:border-t-0">
          <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-slate-500">
            {nextModule ? "Lanjutkan dari sini" : "Jalur selesai"}
          </p>

          {nextModule ? (
            <div className="mt-4 rounded-xl border border-white/[0.08] bg-white/[0.02] p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[9px] uppercase tracking-wider text-slate-600">
                  Modul {String(nextModule.order).padStart(2, "0")}
                </span>
                <LevelBadge level={nextModule.level} />
              </div>
              <h4 className="mt-3 font-display text-[17px] font-semibold leading-snug text-white">
                {nextModule.title}
              </h4>
              <p className="mt-2 line-clamp-2 text-[11.5px] leading-relaxed text-slate-500">
                {nextModule.summary}
              </p>
              <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3">
                <span className="font-mono text-[9.5px] text-slate-600">
                  {nextModule.duration}
                </span>
                <Link
                  href={`/modules/${nextModule.slug}`}
                  className="group inline-flex items-center gap-1.5 rounded-lg bg-emerald-400 px-3 py-2 text-[11px] font-semibold text-emerald-950 transition hover:bg-emerald-300"
                >
                  Buka modul
                  <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          ) : (
            <div className="mt-4 flex flex-1 flex-col items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-400/[0.045] px-5 py-8 text-center">
              <Trophy className="h-8 w-8 text-emerald-300" />
              <p className="mt-3 font-display text-lg font-semibold text-white">
                Semua modul selesai.
              </p>
              <p className="mt-1.5 text-[11.5px] leading-relaxed text-slate-400">
                Kamu telah menuntaskan seluruh 12 modul. Tinjau kembali modul
                atau ulangi kuis untuk memperkuat pemahaman.
              </p>
              <Link
                href="/modules"
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/30 px-3 py-2 text-[11px] font-medium text-emerald-200 transition hover:bg-emerald-400/[0.08]"
              >
                Tinjau semua modul
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          )}

          <div className="mt-auto pt-5">
            <p className="flex items-start gap-2 text-[10px] leading-relaxed text-slate-600">
              <ShieldCheck className="mt-0.5 h-3 w-3 shrink-0" />
              Data hanya tersimpan di localStorage browser ini. Menghapus data
              situs akan mereset progres.
            </p>
            <Link
              href="/progres"
              className="group mt-3 inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-400 transition hover:text-emerald-300"
            >
              Buka dasbor progres
              <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

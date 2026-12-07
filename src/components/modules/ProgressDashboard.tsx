"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Circle,
  Clock3,
  Code2,
  Crown,
  Download,
  GraduationCap,
  Layers,
  Lock,
  RotateCcw,
  Rocket,
  Shield,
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
import { resetProgress } from "@/lib/progress";
import { cn, formatMinutes, padNumber } from "@/lib/utils";

export function ProgressDashboard() {
  const { progress, completedCount, ready } = useProgress();
  const [confirmingReset, setConfirmingReset] = useState(false);

  if (!ready) {
    return (
      <div className="space-y-4" aria-busy="true" aria-label="Memuat progres">
        <div className="grid gap-4 sm:grid-cols-3">
          {[0, 1, 2].map((item) => (
            <div
              key={item}
              className="h-24 animate-pulse rounded-2xl border border-white/[0.06] bg-white/[0.02]"
            />
          ))}
        </div>
        <div className="h-72 animate-pulse rounded-3xl border border-white/[0.06] bg-white/[0.02]" />
        <div className="h-56 animate-pulse rounded-3xl border border-white/[0.06] bg-white/[0.02]" />
      </div>
    );
  }

  const percent = Math.round((completedCount / MODULES.length) * 100);
  const completedMinutes = MODULES.filter((module) =>
    progress.completed.includes(module.slug),
  ).reduce((total, module) => total + module.minutes, 0);
  const completedLevels = LEVELS.filter((level) =>
    getModulesByLevel(level.name).every((module) =>
      progress.completed.includes(module.slug),
    ),
  ).length;
  const nextModule =
    MODULES.find((module) => !progress.completed.includes(module.slug)) ?? null;
  const allCompleted = completedCount === MODULES.length;

  const levelStatus = LEVELS.map((level) => {
    const modules = getModulesByLevel(level.name);
    const done = modules.filter((module) =>
      progress.completed.includes(module.slug),
    ).length;
    return {
      ...level,
      modules,
      done,
      complete: done === modules.length,
      percent: Math.round((done / modules.length) * 100),
    };
  });

  const achievements = [
    {
      title: "Langkah pertama",
      description: "Selesaikan 1 modul pertama.",
      unlocked: completedCount >= 1,
      icon: Rocket,
      tone: {
        icon: "text-emerald-300",
        bg: "bg-emerald-400/10",
        border: "border-emerald-400/20",
      },
    },
    {
      title: "Fondasi kuat",
      description: "Tuntaskan seluruh level Pemula.",
      unlocked: levelStatus[0]?.complete ?? false,
      icon: Shield,
      tone: {
        icon: "text-emerald-300",
        bg: "bg-emerald-400/10",
        border: "border-emerald-400/20",
      },
    },
    {
      title: "Web defender",
      description: "Tuntaskan seluruh level Menengah.",
      unlocked: levelStatus[1]?.complete ?? false,
      icon: Code2,
      tone: {
        icon: "text-amber-300",
        bg: "bg-amber-400/10",
        border: "border-amber-400/20",
      },
    },
    {
      title: "Siap tempur",
      description: "Tuntaskan seluruh 12 modul.",
      unlocked: allCompleted,
      icon: Crown,
      tone: {
        icon: "text-rose-300",
        bg: "bg-rose-400/10",
        border: "border-rose-400/20",
      },
    },
  ];
  const unlockedAchievements = achievements.filter(
    (achievement) => achievement.unlocked,
  ).length;

  const weakQuestions = MODULES.flatMap((module) => {
    const missed = progress.missedQuestionCounts[module.slug] ?? {};
    return module.quiz
      .map((question, index) => ({
        module,
        question,
        index,
        missedCount: missed[String(index)] ?? 0,
      }))
      .filter((item) => item.missedCount > 0);
  })
    .sort((a, b) => b.missedCount - a.missedCount)
    .slice(0, 8);

  function downloadProgress() {
    const blob = new Blob([JSON.stringify(progress, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "cybersec-academy-progress.json";
    anchor.style.display = "none";
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          {
            icon: Layers,
            label: "Modul selesai",
            value: `${completedCount}/${MODULES.length}`,
            note: `${percent}% dari kurikulum`,
            tone: "text-emerald-300",
          },
          {
            icon: Clock3,
            label: "Materi tuntas",
            value: formatMinutes(completedMinutes),
            note: `${completedMinutes} menit terstruktur`,
            tone: "text-sky-300",
          },
          {
            icon: GraduationCap,
            label: "Level tuntas",
            value: `${completedLevels}/3`,
            note: "Pemula · Menengah · Mahir",
            tone: "text-amber-300",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-white/[0.08] bg-ink-900/60 p-4 sm:p-5"
          >
            <div className="flex items-center justify-between">
              <span className={cn("text-[10px] uppercase tracking-[0.14em]", stat.tone)}>
                {stat.label}
              </span>
              <stat.icon className="h-4 w-4 text-slate-600" />
            </div>
            <p className="mt-2.5 font-display text-2xl font-semibold tracking-tight text-white">
              {stat.value}
            </p>
            <p className="mt-1 font-mono text-[9px] text-slate-600">{stat.note}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-900/60 p-6 sm:p-7">
          <div
            className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-emerald-400/[0.06] blur-3xl"
            aria-hidden="true"
          />
          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
            <ProgressRing value={percent} size={132} strokeWidth={8} className="shrink-0">
              <div className="text-center">
                <span className="block font-display text-[30px] font-semibold leading-none tracking-tight text-white">
                  {percent}%
                </span>
                <span className="mt-1.5 block font-mono text-[8.5px] uppercase tracking-[0.16em] text-slate-500">
                  selesai
                </span>
              </div>
            </ProgressRing>
            <div className="min-w-0">
              <p className="eyebrow">Total progres</p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-white">
                {allCompleted
                  ? "Semua jalur tuntas."
                  : completedCount > 0
                    ? "Teruskan momentummu."
                    : "Mulai perjalananmu."}
              </h2>
              <p className="mt-2 max-w-md text-[12.5px] leading-relaxed text-slate-400">
                {completedCount === 0
                  ? "Belum ada modul yang selesai. Mulai dari fondasi CIA Triad dan bangun kebiasaan belajar yang terukur."
                  : allCompleted
                    ? "Dua belas modul telah kamu tuntaskan. Ulangi kuis atau tinjau kembali materi favoritmu kapan saja."
                    : `Kamu sudah menuntaskan ${completedCount} modul dan ${completedMinutes} menit materi. Selesaikan kuis setiap modul untuk menjaga ritme.`}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.07] bg-white/[0.02] px-2 py-1 font-mono text-[9px] text-slate-500">
                  <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                  {completedCount} kuis lulus
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.07] bg-white/[0.02] px-2 py-1 font-mono text-[9px] text-slate-500">
                  <Trophy className="h-3 w-3 text-amber-300" />
                  {unlockedAchievements} pencapaian
                </span>
              </div>
            </div>
          </div>

          <div className="relative mt-7 space-y-3.5 border-t border-white/[0.06] pt-5">
            {levelStatus.map((level) => (
              <div key={level.name}>
                <div className="flex items-center justify-between text-[10.5px]">
                  <span className="flex items-center gap-2 text-slate-400">
                    <span
                      className={cn(
                        "h-1 w-1 rounded-full",
                        LEVEL_ACCENTS[level.accent].dot,
                      )}
                    />
                    {level.name}
                  </span>
                  <span className="font-mono text-slate-600">
                    {level.done}/{level.modules.length}
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/[0.05]">
                  <div
                    className={cn(
                      "h-full rounded-full bg-gradient-to-r transition-all duration-700",
                      LEVEL_ACCENTS[level.accent].gradient,
                    )}
                    style={{ width: `${level.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col rounded-3xl border border-white/[0.08] bg-[#071019]/80 p-6">
          <div className="flex items-center justify-between">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-slate-500">
              {nextModule ? "Modul berikutnya" : "Status jalur"}
            </p>
            {nextModule ? (
              <span className="font-mono text-[9px] text-slate-600">
                {completedCount + 1}/{MODULES.length}
              </span>
            ) : (
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            )}
          </div>

          {nextModule ? (
            <>
              <div className="mt-4">
                <LevelBadge level={nextModule.level} />
              </div>
              <p className="mt-3 font-mono text-[9.5px] uppercase tracking-wider text-slate-600">
                Modul {padNumber(nextModule.order)}
              </p>
              <h3 className="mt-1 font-display text-xl font-semibold leading-snug tracking-tight text-white">
                {nextModule.title}
              </h3>
              <p className="mt-2 text-[12px] leading-relaxed text-slate-400">
                {nextModule.summary}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {nextModule.topics.slice(0, 3).map((topic) => (
                  <span
                    key={topic}
                    className="rounded border border-white/[0.06] bg-white/[0.02] px-1.5 py-0.5 font-mono text-[8.5px] text-slate-500"
                  >
                    {topic}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-4 text-[10px] text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <Clock3 className="h-3 w-3 text-slate-600" />
                  {nextModule.duration}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3 w-3 text-slate-600" />
                  {nextModule.quiz.length} soal
                </span>
              </div>
              <Link
                href={`/modules/${nextModule.slug}`}
                className="group mt-auto inline-flex items-center justify-between gap-2 rounded-xl bg-emerald-400 px-4 py-3 text-[12.5px] font-semibold text-emerald-950 transition hover:bg-emerald-300"
              >
                Lanjutkan belajar
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center py-8 text-center">
              <Trophy className="h-10 w-10 text-amber-300" />
              <p className="mt-3 font-display text-xl font-semibold text-white">
                Level tertinggi tercapai.
              </p>
              <p className="mt-2 max-w-xs text-[12px] leading-relaxed text-slate-400">
                Seluruh modul telah selesai. Kamu bisa mengulang modul mana pun
                untuk memperkuat pemahaman atau menyegarkan keterampilan.
              </p>
              <Link
                href="/modules"
                className="mt-5 inline-flex items-center gap-2 rounded-lg border border-emerald-400/25 bg-emerald-400/[0.06] px-4 py-2.5 text-[11.5px] font-medium text-emerald-200 transition hover:bg-emerald-400/[0.1]"
              >
                Tinjau semua modul
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {levelStatus.map((level) => {
          const accent = LEVEL_ACCENTS[level.accent];
          return (
            <div
              key={level.name}
              className="rounded-2xl border border-white/[0.08] bg-ink-900/55 p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className={cn("h-1.5 w-1.5 rounded-full", accent.dot)} />
                  <span
                    className={cn(
                      "font-mono text-[9.5px] uppercase tracking-[0.16em]",
                      accent.text,
                    )}
                  >
                    {level.name}
                  </span>
                </div>
                <span className="font-mono text-[9px] text-slate-600">
                  {level.done}/{level.modules.length}
                </span>
              </div>

              <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/[0.05]">
                <div
                  className={cn(
                    "h-full rounded-full bg-gradient-to-r transition-all duration-700",
                    accent.gradient,
                  )}
                  style={{ width: `${level.percent}%` }}
                />
              </div>

              <ul className="mt-3.5 space-y-0.5">
                {level.modules.map((module) => {
                  const done = progress.completed.includes(module.slug);
                  return (
                    <li key={module.slug}>
                      <Link
                        href={`/modules/${module.slug}`}
                        className="group flex items-center gap-2.5 rounded-lg px-2 py-2 text-[11px] leading-snug text-slate-400 transition hover:bg-white/[0.035] hover:text-slate-200"
                      >
                        {done ? (
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                        ) : (
                          <Circle className="h-3 w-3 shrink-0 text-slate-700" />
                        )}
                        <span className="flex-1">{module.shortTitle}</span>
                        <ArrowUpRight className="h-3 w-3 shrink-0 text-slate-700 opacity-0 transition group-hover:opacity-100" />
                      </Link>
                    </li>
                  );
                })}
              </ul>

              {level.complete ? (
                <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-2 py-1 font-mono text-[8.5px] uppercase tracking-wider text-emerald-300">
                  <CheckCircle2 className="h-2.5 w-2.5" />
                  Level selesai
                </span>
              ) : null}
            </div>
          );
        })}
      </div>

      <section
        className="rounded-3xl border border-white/[0.08] bg-ink-900/55 p-6"
        aria-labelledby="review-soal-lemah"
      >
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow">Review soal lemah</p>
            <h2
              id="review-soal-lemah"
              className="mt-2 font-display text-xl font-semibold tracking-tight text-white"
            >
              Topik yang perlu diulang
            </h2>
          </div>
          <span className="font-mono text-[9.5px] text-slate-500">
            {weakQuestions.length} soal pernah salah
          </span>
        </div>

        {weakQuestions.length > 0 ? (
          <ul className="mt-5 grid gap-3">
            {weakQuestions.map(({ module, question, index, missedCount }) => (
              <li
                key={`${module.slug}-${index}`}
                className="rounded-xl border border-white/[0.07] bg-white/[0.015] px-4 py-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Link
                    href={`/modules/${module.slug}#kuis`}
                    className="font-mono text-[9px] uppercase tracking-[0.14em] text-sky-300 hover:text-sky-200"
                  >
                    {module.shortTitle}
                  </Link>
                  <span className="font-mono text-[9px] text-rose-300">
                    salah {missedCount}×
                  </span>
                </div>
                <p className="mt-2 text-[12px] font-medium leading-relaxed text-slate-200">
                  {question.question}
                </p>
                <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500">
                  {question.explanation}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 text-[11.5px] leading-relaxed text-slate-500">
            Belum ada soal yang salah dicatat. Riwayat percobaan dan soal lemah
            disimpan lokal, tanpa jawaban privat atau data pihak ketiga.
          </p>
        )}
      </section>

      <div className="rounded-3xl border border-white/[0.08] bg-ink-900/55 p-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow">Pencapaian</p>
            <h2 className="mt-2 font-display text-xl font-semibold tracking-tight text-white">
              Tonggak perjalananmu
            </h2>
          </div>
          <span className="font-mono text-[9.5px] text-slate-500">
            {unlockedAchievements}/{achievements.length} terbuka
          </span>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((achievement) => (
            <div
              key={achievement.title}
              className={cn(
                "rounded-xl border p-4 transition",
                achievement.unlocked
                  ? cn("border-white/[0.08] bg-white/[0.025]")
                  : "border-white/[0.05] bg-white/[0.01]",
              )}
            >
              <div className="flex items-start justify-between">
                <span
                  className={cn(
                    "grid h-8 w-8 place-items-center rounded-lg border",
                    achievement.unlocked
                      ? cn(achievement.tone.bg, achievement.tone.border, achievement.tone.icon)
                      : "border-white/[0.06] bg-white/[0.02] text-slate-600",
                  )}
                >
                  <achievement.icon className="h-4 w-4" />
                </span>
                {achievement.unlocked ? (
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                ) : (
                  <Lock className="h-3 w-3 text-slate-600" />
                )}
              </div>
              <p
                className={cn(
                  "mt-3 text-[12px] font-semibold",
                  achievement.unlocked ? "text-slate-200" : "text-slate-500",
                )}
              >
                {achievement.title}
              </p>
              <p className="mt-1 text-[10.5px] leading-relaxed text-slate-600">
                {achievement.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-4 flex justify-end">
          <button
            type="button"
            onClick={downloadProgress}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] px-3 py-2 font-mono text-[10px] text-slate-400 transition hover:border-emerald-400/25 hover:text-emerald-300"
          >
            <Download className="h-3 w-3" />
            Ekspor progres JSON
          </button>
        </div>

        <div className="mt-4 flex flex-col gap-3 border-t border-white/[0.06] pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-start gap-2 text-[10.5px] leading-relaxed text-slate-500">
            <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400/70" />
            Progres dan pencapaian hanya tersimpan di browser ini. Tidak ada data
            yang dikirim ke server. Kamu bisa mengunduh salinan JSON.
          </p>

          {confirmingReset ? (
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] text-rose-300">
                Hapus semua progres?
              </span>
              <button
                type="button"
                onClick={() => {
                  resetProgress();
                  setConfirmingReset(false);
                }}
                className="rounded-lg border border-rose-400/30 bg-rose-400/[0.08] px-3 py-2 font-mono text-[10px] text-rose-200 transition hover:bg-rose-400/[0.14]"
              >
                Ya, reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmingReset(false)}
                className="rounded-lg border border-white/[0.09] px-3 py-2 font-mono text-[10px] text-slate-400 transition hover:text-slate-200"
              >
                Batal
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmingReset(true)}
              disabled={completedCount === 0}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/[0.08] px-3 py-2 font-mono text-[10px] text-slate-500 transition hover:border-rose-400/25 hover:text-rose-300 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <RotateCcw className="h-3 w-3" />
              Reset progres
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

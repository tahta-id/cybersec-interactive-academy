"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  Search,
  X,
} from "lucide-react";
import { LevelBadge } from "@/components/ui/LevelBadge";
import { useProgress } from "@/hooks/useProgress";
import {
  LEVELS,
  LEVEL_ACCENTS,
  MODULES,
  getLevelInfo,
  type LevelName,
} from "@/lib/modules";
import { cn, padNumber } from "@/lib/utils";

type FilterValue = "Semua" | LevelName;

const FILTERS: FilterValue[] = ["Semua", ...LEVELS.map((level) => level.name)];

export function ModuleBrowser() {
  const [filter, setFilter] = useState<FilterValue>("Semua");
  const [query, setQuery] = useState("");
  const { progress, completedCount, ready } = useProgress();

  const normalizedQuery = query.trim().toLowerCase();

  const filteredModules = useMemo(() => {
    return MODULES.filter((module) => {
      const levelMatch = filter === "Semua" || module.level === filter;
      const searchMatch =
        normalizedQuery.length === 0 ||
        [module.title, module.shortTitle, module.summary, ...module.topics]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery);
      return levelMatch && searchMatch;
    });
  }, [filter, normalizedQuery]);

  return (
    <div>
      <div className="flex flex-col gap-4 border-b border-white/[0.07] pb-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {FILTERS.map((value) => {
            const active = filter === value;
            return (
              <button
                key={value}
                type="button"
                onClick={() => setFilter(value)}
                aria-pressed={active}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] transition",
                  active
                    ? "border-emerald-400/35 bg-emerald-400/[0.08] text-emerald-200"
                    : "border-white/[0.08] bg-white/[0.015] text-slate-500 hover:border-white/20 hover:text-slate-300",
                )}
              >
                {value}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari modul, topik, atau tools..."
            aria-label="Cari modul"
            className="w-full rounded-lg border border-white/[0.09] bg-white/[0.025] py-2 pl-9 pr-9 text-[12px] text-slate-200 outline-none transition placeholder:text-slate-600 focus:border-emerald-400/30 focus:ring-2 focus:ring-emerald-400/10"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-500 transition hover:text-slate-200"
              aria-label="Hapus pencarian"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : null}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between text-[10.5px] text-slate-500">
        <p>
          Menampilkan{" "}
          <span className="font-mono text-slate-300">{filteredModules.length}</span>{" "}
          dari {MODULES.length} modul
        </p>
        <p className="font-mono">
          <span className="text-emerald-300">{ready ? completedCount : 0}</span>
          <span className="text-slate-600">/{MODULES.length} selesai</span>
        </p>
      </div>

      {filteredModules.length > 0 ? (
        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredModules.map((module) => {
            const info = getLevelInfo(module.level);
            const accent = LEVEL_ACCENTS[info.accent];
            const isDone = progress.completed.includes(module.slug);

            return (
              <Link
                key={module.slug}
                href={`/modules/${module.slug}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-900/55 p-5 transition duration-300 hover:-translate-y-0.5 hover:border-white/[0.16] hover:bg-ink-850/80 hover:shadow-panel"
              >
                <span
                  className={cn(
                    "absolute inset-x-0 top-0 h-px bg-gradient-to-r opacity-60",
                    accent.gradient,
                  )}
                  aria-hidden="true"
                />

                <div className="flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="shrink-0 font-mono text-[9px] tracking-wider text-slate-600">
                      MODUL {padNumber(module.order)}
                    </span>
                    <span className="text-slate-700">/</span>
                    <LevelBadge level={module.level} />
                  </div>
                  {isDone ? (
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-emerald-400"
                      aria-label="Modul selesai"
                    />
                  ) : (
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-700 transition group-hover:text-slate-400" />
                  )}
                </div>

                <h3 className="mt-4 font-display text-[16.5px] font-semibold leading-snug tracking-tight text-slate-100 transition group-hover:text-white">
                  {module.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-[11.5px] leading-relaxed text-slate-500">
                  {module.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {module.topics.slice(0, 3).map((topic) => (
                    <span
                      key={topic}
                      className="rounded border border-white/[0.06] bg-white/[0.02] px-1.5 py-0.5 font-mono text-[8.5px] text-slate-500"
                    >
                      {topic}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex items-center justify-between border-t border-white/[0.06] pt-3.5">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px] text-slate-600">
                    <Clock3 className="h-3 w-3" />
                    {module.duration}
                  </span>
                  <span
                    className={cn(
                      "inline-flex items-center gap-1 font-mono text-[9.5px] transition",
                      isDone
                        ? "text-emerald-400/80"
                        : "text-slate-500 group-hover:text-emerald-300",
                    )}
                  >
                    {isDone ? "Selesai" : "Mulai modul"}
                    <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="mt-5 flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/[0.1] bg-white/[0.015] px-6 py-16 text-center">
          <span className="grid h-11 w-11 place-items-center rounded-full border border-white/[0.08] bg-white/[0.03]">
            <Search className="h-5 w-5 text-slate-500" />
          </span>
          <p className="mt-4 text-sm font-medium text-slate-300">
            Tidak ada modul yang cocok.
          </p>
          <p className="mt-1.5 max-w-sm text-[11.5px] leading-relaxed text-slate-500">
            Coba kata kunci lain atau kembali ke seluruh kurikulum.
          </p>
          <button
            type="button"
            onClick={() => {
              setFilter("Semua");
              setQuery("");
            }}
            className="mt-4 rounded-lg border border-emerald-400/25 bg-emerald-400/[0.06] px-3.5 py-2 font-mono text-[10px] text-emerald-200 transition hover:bg-emerald-400/[0.1]"
          >
            Reset filter
          </button>
        </div>
      )}
    </div>
  );
}

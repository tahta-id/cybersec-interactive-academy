"use client";

import { CheckCircle2, ClipboardCheck, RotateCcw } from "lucide-react";
import { useId, useState } from "react";
import type { PracticeCheckpoint } from "@/lib/module-resources";
import { cn } from "@/lib/utils";

export function PracticeCard({ checkpoint }: { checkpoint: PracticeCheckpoint }) {
  const id = useId();
  const [checked, setChecked] = useState<boolean[]>(() =>
    checkpoint.steps.map(() => false),
  );
  const checkedCount = checked.filter(Boolean).length;
  const percent = Math.round((checkedCount / checkpoint.steps.length) * 100);
  const complete = checkedCount === checkpoint.steps.length;

  function toggle(index: number) {
    setChecked((current) =>
      current.map((value, itemIndex) =>
        itemIndex === index ? !value : value,
      ),
    );
  }

  return (
    <section
      className="my-8 rounded-2xl border border-emerald-400/15 bg-emerald-400/[0.025] p-4 sm:p-5"
      aria-labelledby={`${id}-title`}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <p className="flex items-center gap-2 font-mono text-[9.5px] font-semibold uppercase tracking-[0.16em] text-emerald-300/85">
            <ClipboardCheck className="h-3.5 w-3.5" />
            Checkpoint praktik
          </p>
          <h2 id={`${id}-title`} className="mt-2 text-lg font-semibold text-white">
            {checkpoint.title}
          </h2>
        </div>
        <span className="shrink-0 rounded-full border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 font-mono text-[9.5px] text-slate-400">
          {checkedCount}/{checkpoint.steps.length}
        </span>
      </div>

      <p className="mt-3 text-[12.5px] leading-relaxed text-slate-400">
        <span className="font-semibold text-slate-300">Skenario: </span>
        {checkpoint.scenario}
      </p>

      <div className="mt-4 rounded-xl border border-amber-400/15 bg-amber-400/[0.025] px-3.5 py-3">
        <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-amber-300">
          Batas aman
        </p>
        <p className="mt-1.5 text-[11.5px] leading-relaxed text-slate-400">
          {checkpoint.safety}
        </p>
      </div>

      <ul className="mt-4 space-y-2">
        {checkpoint.steps.map((step, index) => {
          const checkboxId = `${id}-step-${index}`;
          return (
            <li key={step}>
              <label
                htmlFor={checkboxId}
                className={cn(
                  "flex cursor-pointer items-start gap-3 rounded-lg border px-3 py-2.5 transition",
                  checked[index]
                    ? "border-emerald-400/25 bg-emerald-400/[0.05]"
                    : "border-white/[0.07] bg-white/[0.015] hover:border-white/20",
                )}
              >
                <input
                  id={checkboxId}
                  type="checkbox"
                  checked={checked[index]}
                  onChange={() => toggle(index)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-emerald-400"
                />
                <span className="text-[12px] leading-relaxed text-slate-300">
                  {step}
                </span>
              </label>
            </li>
          );
        })}
      </ul>

      <div
        className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/[0.06]"
        role="progressbar"
        aria-label="Checklist praktik"
        aria-valuemin={0}
        aria-valuemax={checkpoint.steps.length}
        aria-valuenow={checkedCount}
      >
        <div
          className="h-full rounded-full bg-emerald-400 transition-all"
          style={{ width: `${percent}%` }}
        />
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-white/[0.07] bg-black/20 px-3.5 py-3">
          <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-slate-500">
            Bukti penyelesaian
          </p>
          <p className="mt-1.5 text-[11.5px] leading-relaxed text-slate-400">
            {checkpoint.evidence}
          </p>
        </div>
        <div className="rounded-xl border border-white/[0.07] bg-black/20 px-3.5 py-3">
          <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-slate-500">
            Cleanup
          </p>
          <p className="mt-1.5 text-[11.5px] leading-relaxed text-slate-400">
            {checkpoint.cleanup}
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="inline-flex items-center gap-1.5 text-[10.5px] text-slate-500" aria-live="polite">
          {complete ? (
            <>
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
              Checklist selesai. Verifikasi hasil aktual di lab.
            </>
          ) : (
            "Checklist ini tidak memverifikasi aksi lab secara otomatis."
          )}
        </p>
        <button
          type="button"
          onClick={() => setChecked(checkpoint.steps.map(() => false))}
          disabled={checkedCount === 0}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/[0.08] px-2.5 py-1.5 font-mono text-[9.5px] text-slate-400 transition hover:text-slate-200 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <RotateCcw className="h-3 w-3" />
          Reset
        </button>
      </div>
    </section>
  );
}

import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Code2,
  LockKeyhole,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { MODULES, TOTAL_QUIZ_QUESTIONS } from "@/lib/modules";

function HeroTerminal() {
  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      <div
        className="absolute left-1/2 top-1/2 -z-10 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/[0.07] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute left-1/2 top-1/2 -z-10 h-[430px] w-[430px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-emerald-400/[0.07]"
        aria-hidden="true"
      />
      <div
        className="absolute left-1/2 top-1/2 -z-10 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.035]"
        aria-hidden="true"
      />

      <div className="relative overflow-hidden rounded-2xl border border-white/[0.12] bg-[#050b13]/95 shadow-panel backdrop-blur">
        <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] bg-white/[0.018] px-4 py-3">
          <div className="flex items-center gap-2.5">
            <span className="flex gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-rose-400/80" />
              <span className="h-2 w-2 rounded-full bg-amber-400/80" />
              <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
            </span>
            <span className="font-mono text-[10px] text-slate-500">
              sqli-lab — sandbox
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.12em] text-emerald-300">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            local
          </span>
        </div>

        <div className="flex items-center gap-2 border-b border-white/[0.05] bg-black/20 px-4 py-2">
          <LockKeyhole className="h-3 w-3 text-emerald-400/70" />
          <span className="font-mono text-[9.5px] text-slate-500">
            http://127.0.0.1:5000
          </span>
          <span className="ml-auto rounded border border-white/[0.07] px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-wider text-slate-600">
            isolated
          </span>
        </div>

        <div className="relative overflow-hidden px-4 py-4 font-mono text-[10.5px] leading-[1.9] sm:text-[11px]">
          <span
            className="pointer-events-none absolute inset-x-0 top-0 h-24 animate-scan bg-gradient-to-b from-emerald-300/[0.05] via-emerald-300/[0.015] to-transparent"
            aria-hidden="true"
          />

          <div className="relative space-y-2.5">
            <div className="animate-fade-in text-slate-300">
              <span className="text-emerald-500">$</span> docker compose up -d
            </div>
            <div className="animate-fade-in text-[10px] text-slate-600 [animation-delay:100ms]">
              [+] Running 1/1
            </div>
            <div className="animate-fade-in text-slate-400 [animation-delay:180ms]">
              <span className="text-emerald-400">✔</span> Container{" "}
              <span className="text-slate-200">sqli-lab</span> started
              <span className="ml-2 text-slate-600">127.0.0.1:5000</span>
            </div>

            <div className="h-2" />

            <div className="animate-fade-in text-slate-300 [animation-delay:280ms]">
              <span className="text-emerald-500">$</span> curl -s -X POST
              .../api/vulnerable/login
            </div>
            <div className="animate-fade-in rounded-lg border border-rose-400/15 bg-rose-400/[0.045] px-3 py-2 [animation-delay:360ms]">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[9px] font-semibold uppercase tracking-wider text-rose-300">
                  200 OK
                </span>
                <span className="text-[9px] text-rose-300/80">auth bypass</span>
              </div>
              <p className="mt-1 text-[10px] text-slate-500">
                payload:{" "}
                <span className="text-amber-200/80">' OR '1'='1' --</span>
              </p>
              <p className="text-[10px] text-slate-500">
                role:{" "}
                <span className="text-rose-200">administrator</span>
              </p>
            </div>

            <div className="animate-fade-in text-slate-300 [animation-delay:460ms]">
              <span className="text-emerald-500">$</span> curl -s -X POST
              .../api/secure/login
            </div>
            <div className="animate-fade-in rounded-lg border border-emerald-400/15 bg-emerald-400/[0.04] px-3 py-2 [animation-delay:540ms]">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[9px] font-semibold uppercase tracking-wider text-emerald-300">
                  401 Unauthorized
                </span>
                <span className="text-[9px] text-emerald-300/60">
                  parameterized
                </span>
              </div>
              <p className="mt-1 text-[10px] text-slate-500">
                input diperlakukan sebagai data, bukan sintaks
              </p>
            </div>

            <div className="animate-fade-in flex items-center gap-1.5 text-emerald-500 [animation-delay:640ms]">
              <span>$</span>
              <span className="h-3.5 w-1.5 animate-caret bg-emerald-400/80" />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] bg-white/[0.015] px-4 py-2.5 font-mono text-[8.5px] uppercase tracking-wider text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3 w-3 text-emerald-400/70" />
            sandbox terisolasi
          </span>
          <span>data fiktif · no network</span>
        </div>
      </div>

      <div className="absolute -right-3 -top-5 hidden items-center gap-2 rounded-xl border border-white/[0.1] bg-[#08111c]/95 px-3 py-2 shadow-panel backdrop-blur sm:flex">
        <span className="grid h-6 w-6 place-items-center rounded-md border border-emerald-400/20 bg-emerald-400/[0.07]">
          <ShieldCheck className="h-3 w-3 text-emerald-300" />
        </span>
        <div>
          <p className="font-mono text-[8px] uppercase tracking-wider text-slate-500">
            defensive lab
          </p>
          <p className="text-[10px] font-medium text-slate-200">0.0.0.0 → localhost</p>
        </div>
      </div>

      <div className="absolute -bottom-5 -left-2 hidden items-center gap-2 rounded-xl border border-white/[0.1] bg-[#08111c]/95 px-3 py-2 shadow-panel backdrop-blur sm:flex">
        <Terminal className="h-3.5 w-3.5 text-slate-500" />
        <p className="font-mono text-[9px] text-slate-400">
          modul 06 <span className="text-slate-600">/</span>{" "}
          <span className="text-amber-200/80">sql injection</span>
        </p>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-16 pt-14 sm:pt-20 lg:pb-24">
      <div className="container-shell">
        <div className="grid items-center gap-14 lg:grid-cols-[1.04fr_0.96fr] lg:gap-10">
          <div className="animate-fade-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.05] py-1.5 pl-2 pr-3">
              <span className="rounded-full bg-emerald-400/15 p-1">
                <span className="block h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
              <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-emerald-200/80">
                12 modul · 3 level · fokus defensif
              </span>
            </div>

            <h1 className="mt-6 font-display text-[2.85rem] font-semibold leading-[1.02] tracking-[-0.045em] text-white sm:text-6xl lg:text-[4.35rem]">
              Pahami serangan.
              <br />
              <span className="text-gradient">Bangun pertahanan.</span>
            </h1>

            <p className="mt-6 max-w-xl text-[14.5px] leading-relaxed text-slate-400 sm:text-base">
              Kurikulum keamanan siber berbahasa Indonesia yang menghubungkan
              teori dengan praktik nyata — dari CIA Triad dan Linux hardening
              sampai SQL injection, threat hunting, dan respons insiden.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/modules/01-cia-triad-threat-modeling"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-400 px-5 py-3.5 text-[13px] font-semibold text-emerald-950 shadow-[0_0_36px_-12px_rgba(52,211,153,0.55)] transition hover:bg-emerald-300"
              >
                Mulai dari modul 01
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="#kurikulum"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.025] px-5 py-3.5 text-[13px] font-medium text-slate-200 transition hover:border-white/20 hover:bg-white/[0.045]"
              >
                <BookOpen className="h-4 w-4 text-slate-400" />
                Jelajahi kurikulum
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
              {[
                "Simulasi aman di browser",
                "Kode rentan vs aman",
                "Progres tersimpan lokal",
              ].map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 text-[10.5px] text-slate-500"
                >
                  <CheckCircle2 className="h-3 w-3 text-emerald-400/80" />
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-10 grid max-w-md grid-cols-3 divide-x divide-white/[0.07] border-t border-white/[0.08] pt-6">
              {[
                { value: String(MODULES.length), label: "Modul" },
                { value: "3", label: "Tingkat" },
                {
                  value: String(TOTAL_QUIZ_QUESTIONS),
                  label: "Soal evaluasi",
                },
              ].map((stat) => (
                <div key={stat.label} className="px-4 first:pl-0">
                  <p className="font-display text-2xl font-semibold tracking-tight text-white">
                    {stat.value}
                  </p>
                  <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-slate-600">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="animate-fade-in [animation-delay:200ms]">
            <HeroTerminal />
          </div>
        </div>
      </div>

      <div
        className="pointer-events-none absolute -bottom-32 left-1/2 h-64 w-[800px] -translate-x-1/2 rounded-full bg-emerald-500/[0.05] blur-3xl"
        aria-hidden="true"
      />
    </section>
  );
}

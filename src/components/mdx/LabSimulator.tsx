"use client";

import { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Info,
  KeyRound,
  Loader2,
  Play,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  User,
  WifiOff,
} from "lucide-react";
import { cn } from "@/lib/utils";

type Mode = "vulnerable" | "secure";
type Tone = "danger" | "success" | "info";

interface Outcome {
  status: number;
  statusText: string;
  body: Record<string, unknown>;
  note: string;
  tone: Tone;
  bypass: boolean;
}

const ADMIN = {
  id: 1,
  username: "admin",
  password: "S3cr3tAdmin#2026",
  role: "administrator",
};

const STUDENT = {
  id: 2,
  username: "mahasiswa",
  password: "belajar123",
  role: "student",
};

const INJECTION_PATTERN = /(--|#|'\s*or\s+(?:'1'\s*=\s*'1'|1\s*=\s*1|true))/i;

const PRESETS = [
  {
    label: "Login admin",
    username: "admin",
    password: "S3cr3tAdmin#2026",
  },
  {
    label: "Bypass OR",
    username: "' OR '1'='1' --",
    password: "apa saja",
  },
  {
    label: "Komentar SQL",
    username: "admin' --",
    password: "apa saja",
  },
  {
    label: "User biasa",
    username: "mahasiswa",
    password: "belajar123",
  },
];

const TONE_STYLES: Record<Tone, { box: string; icon: string; iconNode: typeof Info }> = {
  danger: {
    box: "border-rose-400/20 bg-rose-400/[0.05] text-rose-100/80",
    icon: "text-rose-300",
    iconNode: AlertTriangle,
  },
  success: {
    box: "border-emerald-400/20 bg-emerald-400/[0.045] text-emerald-100/80",
    icon: "text-emerald-300",
    iconNode: CheckCircle2,
  },
  info: {
    box: "border-sky-400/20 bg-sky-400/[0.045] text-sky-100/80",
    icon: "text-sky-300",
    iconNode: Info,
  },
};

export function LabSimulator() {
  const [mode, setMode] = useState<Mode>("vulnerable");
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("S3cr3tAdmin#2026");
  const [result, setResult] = useState<Outcome | null>(null);
  const [running, setRunning] = useState(false);
  const [attempts, setAttempts] = useState(0);

  const triedBypass = INJECTION_PATTERN.test(username);

  function switchMode(nextMode: Mode) {
    setMode(nextMode);
    setResult(null);
  }

  function applyPreset(preset: (typeof PRESETS)[number]) {
    setUsername(preset.username);
    setPassword(preset.password);
    setResult(null);
  }

  function resetLab() {
    setMode("vulnerable");
    setUsername("admin");
    setPassword("S3cr3tAdmin#2026");
    setResult(null);
    setAttempts(0);
  }

  function runSimulation() {
    if (running) return;
    setRunning(true);
    setResult(null);

    window.setTimeout(() => {
      const isAdmin = username === ADMIN.username && password === ADMIN.password;
      const isStudent =
        username === STUDENT.username && password === STUDENT.password;
      const validCredentials = isAdmin || isStudent;
      const bypassSucceeds = mode === "vulnerable" && triedBypass;

      let next: Outcome;

      if (validCredentials) {
        const user = isAdmin ? ADMIN : STUDENT;
        next = {
          status: 200,
          statusText: "OK",
          body: {
            status: "success",
            user: {
              id: user.id,
              username: user.username,
              role: user.role,
            },
          },
          note:
            mode === "vulnerable"
              ? "Kredensial valid. Di mode rentan, kueri tetap berbahaya jika input berisi sintaks tambahan. Coba salah satu payload pada chip di atas."
              : "Kredensial valid dan kueri tetap aman. Placeholder mengikat input sebagai data, bukan bagian dari sintaks SQL.",
          tone: "info",
          bypass: false,
        };
      } else if (bypassSucceeds) {
        next = {
          status: 200,
          statusText: "OK",
          body: {
            status: "success",
            user: {
              id: ADMIN.id,
              username: ADMIN.username,
              role: ADMIN.role,
            },
          },
          note:
            "Autentikasi berhasil dilewati. Komentar SQL (--) atau kondisi OR mengubah logika kueri, sehingga validasi kata sandi tidak lagi membatasi hasil. Inilah dampak nyata injeksi pada kueri yang dirangkai sebagai string.",
          tone: "danger",
          bypass: true,
        };
      } else {
        next = {
          status: 401,
          statusText: "Unauthorized",
          body: {
            status: "failed",
            message: "Kredensial salah",
          },
          note:
            mode === "secure" && triedBypass
              ? "Mode aman menolak payload. Parameterized query memperlakukan seluruh input sebagai nilai literal, sehingga karakter kutip dan komentar tidak pernah dieksekusi sebagai sintaks."
              : "Kredensial tidak ditemukan. Coba kredensial demo atau payload yang disediakan untuk melihat perbedaan perilaku setiap mode.",
          tone: mode === "secure" && triedBypass ? "success" : "info",
          bypass: false,
        };
      }

      setResult(next);
      setAttempts((value) => value + 1);
      setRunning(false);
    }, 420);
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-white/[0.1] bg-[#060d17] shadow-panel">
      <div className="flex flex-col gap-4 border-b border-white/[0.07] bg-white/[0.018] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div className="flex items-center gap-3">
          <span className="relative grid h-9 w-9 place-items-center rounded-lg border border-emerald-400/20 bg-emerald-400/[0.07] text-emerald-300">
            <Terminal className="h-4 w-4" />
            <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full border border-[#060d17] bg-emerald-400" />
          </span>
          <div>
            <h3 className="font-display text-[15px] font-semibold tracking-tight text-white">
              SQL Injection Sandbox
            </h3>
            <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.18em] text-slate-500">
              browser simulation · data fiktif
            </p>
          </div>
        </div>

        <div
          className="inline-flex w-fit items-center rounded-lg border border-white/[0.09] bg-black/25 p-0.5"
          role="group"
          aria-label="Mode simulasi"
        >
          <button
            type="button"
            aria-pressed={mode === "vulnerable"}
            onClick={() => switchMode("vulnerable")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[11.5px] font-medium transition",
              mode === "vulnerable"
                ? "bg-rose-500/15 text-rose-200 shadow-[inset_0_0_0_1px_rgba(251,113,133,0.2)]"
                : "text-slate-500 hover:text-slate-300",
            )}
          >
            <ShieldAlert className="h-3 w-3" />
            Rentan
          </button>
          <button
            type="button"
            aria-pressed={mode === "secure"}
            onClick={() => switchMode("secure")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[11.5px] font-medium transition",
              mode === "secure"
                ? "bg-emerald-500/15 text-emerald-200 shadow-[inset_0_0_0_1px_rgba(52,211,153,0.2)]"
                : "text-slate-500 hover:text-slate-300",
            )}
          >
            <ShieldCheck className="h-3 w-3" />
            Aman
          </button>
        </div>
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          runSimulation();
        }}
        className="space-y-4 px-4 py-5 sm:px-5"
      >
        <div className="grid gap-3.5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="lab-username"
              className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500"
            >
              Username
            </label>
            <div className="relative">
              <User className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
              <input
                id="lab-username"
                name="username"
                type="text"
                value={username}
                onChange={(event) => {
                  setUsername(event.target.value);
                  setResult(null);
                }}
                autoComplete="off"
                spellCheck={false}
                className="w-full rounded-lg border border-white/[0.09] bg-black/35 py-2.5 pl-9 pr-3 font-mono text-[12px] text-amber-200 outline-none transition placeholder:text-slate-600 focus:border-amber-300/40 focus:ring-2 focus:ring-amber-300/10"
                placeholder="admin"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="lab-password"
              className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500"
            >
              Password
            </label>
            <div className="relative">
              <KeyRound className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
              <input
                id="lab-password"
                name="password"
                type="text"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setResult(null);
                }}
                autoComplete="off"
                spellCheck={false}
                className="w-full rounded-lg border border-white/[0.09] bg-black/35 py-2.5 pl-9 pr-3 font-mono text-[12px] text-amber-200/90 outline-none transition placeholder:text-slate-600 focus:border-amber-300/40 focus:ring-2 focus:ring-amber-300/10"
                placeholder="kata sandi"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 font-mono text-[9.5px] uppercase tracking-wider text-slate-600">
            Payload cepat
          </span>
          {PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => applyPreset(preset)}
              className="rounded-md border border-white/[0.08] bg-white/[0.02] px-2 py-1 font-mono text-[9.5px] text-slate-400 transition hover:border-amber-300/25 hover:bg-amber-300/[0.04] hover:text-amber-200"
            >
              {preset.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="submit"
            disabled={running}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-400 px-4 py-2.5 text-[12.5px] font-semibold text-emerald-950 transition hover:bg-emerald-300 disabled:cursor-wait disabled:opacity-70"
          >
            {running ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Play className="h-3.5 w-3.5 fill-current" />
            )}
            {running ? "Mengeksekusi..." : "Jalankan simulasi"}
          </button>
          <button
            type="button"
            onClick={resetLab}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.09] px-3 py-2.5 font-mono text-[10.5px] text-slate-400 transition hover:border-white/20 hover:text-slate-200"
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </button>
          <span className="ml-auto hidden font-mono text-[9.5px] text-slate-600 sm:block">
            {mode === "vulnerable" ? "mode: string concatenation" : "mode: parameterized query"}
          </span>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          <div className="min-w-0 overflow-hidden rounded-xl border border-white/[0.08] bg-black/30">
            <div className="flex items-center justify-between border-b border-white/[0.07] px-3 py-2">
              <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-slate-500">
                Kueri yang dijalankan
              </span>
              <span
                className={cn(
                  "rounded border px-1.5 py-0.5 font-mono text-[8.5px] uppercase tracking-wider",
                  mode === "vulnerable"
                    ? "border-rose-400/20 bg-rose-400/[0.06] text-rose-300"
                    : "border-emerald-400/20 bg-emerald-400/[0.06] text-emerald-300",
                )}
              >
                {mode === "vulnerable" ? "concatenated" : "prepared"}
              </span>
            </div>
            <pre
              className="max-h-[190px] overflow-auto p-3 font-mono text-[10.5px] leading-[1.8] text-slate-400"
              tabIndex={0}
              aria-label="Kueri SQL simulasi"
            >
              <code>
                <span className="text-rose-300/90">SELECT</span> id, username, role
                {"\n"}
                <span className="text-rose-300/90">FROM</span> users{"\n"}
                <span className="text-rose-300/90">WHERE</span> username ={" "}
                {mode === "vulnerable" ? (
                  <>
                    &apos;
                    <span className="rounded bg-amber-400/10 px-0.5 text-amber-200">
                      {username}
                    </span>
                    &apos; <span className="text-rose-300/90">AND</span> password ={" "}
                    &apos;
                    <span className="rounded bg-amber-400/10 px-0.5 text-amber-200/80">
                      {password}
                    </span>
                    &apos;;
                  </>
                ) : (
                  <>
                    <span className="rounded bg-sky-400/10 px-1 text-sky-300">?</span>{" "}
                    <span className="text-rose-300/90">AND</span> password ={" "}
                    <span className="rounded bg-sky-400/10 px-1 text-sky-300">?</span>;
                    {"\n\n"}
                    <span className="text-slate-600">
                      -- placeholder mengikat nilai sebagai data
                    </span>
                    {"\n"}
                    <span className="text-slate-500">params = [</span>
                    <span className="text-amber-200">&quot;{username}&quot;</span>
                    <span className="text-slate-500">, </span>
                    <span className="text-amber-200/80">&quot;{password}&quot;</span>
                    <span className="text-slate-500">]</span>
                  </>
                )}
              </code>
            </pre>
            <div className="border-t border-white/[0.06] px-3 py-2 font-mono text-[9px] text-slate-600">
              {mode === "vulnerable"
                ? "input disisipkan langsung ke string SQL"
                : "input tidak dapat mengubah struktur kueri"}
            </div>
          </div>

          <div
            className="min-w-0 overflow-hidden rounded-xl border border-white/[0.08] bg-black/30"
            aria-live="polite"
          >
            <div className="flex items-center justify-between border-b border-white/[0.07] px-3 py-2">
              <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-slate-500">
                Respons server
              </span>
              {result ? (
                <span className="flex items-center gap-1.5">
                  {result.bypass ? (
                    <span className="rounded border border-rose-400/25 bg-rose-400/[0.08] px-1.5 py-0.5 font-mono text-[8.5px] uppercase tracking-wider text-rose-300">
                      auth bypass
                    </span>
                  ) : null}
                  <span
                    className={cn(
                      "rounded border px-1.5 py-0.5 font-mono text-[8.5px] uppercase tracking-wider",
                      result.status === 200
                        ? "border-emerald-400/20 bg-emerald-400/[0.06] text-emerald-300"
                        : "border-rose-400/20 bg-rose-400/[0.06] text-rose-300",
                    )}
                  >
                    {result.status} {result.statusText}
                  </span>
                </span>
              ) : (
                <span className="font-mono text-[8.5px] uppercase tracking-wider text-slate-600">
                  idle
                </span>
              )}
            </div>

            {result ? (
              <pre
                className="max-h-[190px] overflow-auto p-3 font-mono text-[10.5px] leading-[1.8] text-emerald-200/80"
                tabIndex={0}
                aria-label="Respons JSON simulasi"
              >
                <code>{JSON.stringify(result.body, null, 2)}</code>
              </pre>
            ) : (
              <div className="flex h-[158px] flex-col items-center justify-center px-4 text-center">
                <Terminal className="h-5 w-5 text-slate-600" />
                <p className="mt-2 text-[11.5px] text-slate-500">
                  Belum ada eksekusi.
                </p>
                <p className="mt-1 text-[10px] leading-relaxed text-slate-600">
                  Pilih mode, isi input, lalu jalankan simulasi.
                </p>
              </div>
            )}

            <div className="border-t border-white/[0.06] px-3 py-2 font-mono text-[9px] text-slate-600">
              {mode === "vulnerable"
                ? "payload dapat mengubah logika autentikasi"
                : "hasil validasi sesuai kredensial sebenarnya"}
            </div>
          </div>
        </div>

        {result ? (
          <div
            className={cn(
              "flex items-start gap-2.5 rounded-lg border px-3.5 py-3 text-[11.5px] leading-relaxed",
              TONE_STYLES[result.tone].box,
            )}
          >
            {(() => {
              const Icon = TONE_STYLES[result.tone].iconNode;
              return (
                <Icon
                  className={cn(
                    "mt-0.5 h-3.5 w-3.5 shrink-0",
                    TONE_STYLES[result.tone].icon,
                  )}
                />
              );
            })()}
            <p>{result.note}</p>
          </div>
        ) : null}
      </form>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] bg-white/[0.015] px-4 py-2.5 font-mono text-[9px] text-slate-600 sm:px-5">
        <span className="inline-flex items-center gap-1.5">
          <WifiOff className="h-3 w-3" />
          100% client-side · tidak ada koneksi ke server atau database nyata
        </span>
        <span>attempts: {String(attempts).padStart(2, "0")}</span>
      </div>
    </div>
  );
}

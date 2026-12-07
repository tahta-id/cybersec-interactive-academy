import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  CheckCircle2,
  Database,
  HardDrive,
  LockKeyhole,
  Network,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  TriangleAlert,
  UserRound,
} from "lucide-react";
import { Callout } from "@/components/mdx/Callout";
import { CodeDiffViewer } from "@/components/mdx/CodeDiffViewer";
import { CommandBlock } from "@/components/mdx/CommandBlock";
import { LabSimulator } from "@/components/mdx/LabSimulator";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Lab SQL Injection Docker",
  description:
    "Jalankan lab SQL injection lokal yang terisolasi: container non-root, read-only filesystem, capability dibuang, dan hanya terikat ke 127.0.0.1.",
  alternates: {
    canonical: "/lab",
  },
  openGraph: {
    title: "Lab SQL Injection Docker",
    description:
      "Jalankan lab SQL injection lokal yang terisolasi dengan pembandingan endpoint rentan dan aman.",
    url: "/lab",
    type: "article",
    locale: "id_ID",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "CyberSec Interactive Academy — Lab SQL Injection Docker",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lab SQL Injection Docker",
    description:
      "Jalankan lab SQL injection lokal yang terisolasi dengan pembandingan endpoint rentan dan aman.",
    images: ["/opengraph-image.png"],
  },
};

const ENDPOINTS = [
  {
    method: "GET",
    path: "/health",
    description: "Cek status lab tanpa menyentuh basis data.",
  },
  {
    method: "GET",
    path: "/",
    description: "Antarmuka lab lokal untuk mencoba kedua endpoint.",
  },
  {
    method: "POST",
    path: "/api/vulnerable/login",
    description:
      "Endpoint sengaja rentan: input digabung langsung ke string SQL.",
  },
  {
    method: "POST",
    path: "/api/secure/login",
    description:
      "Endpoint diperbaiki: nilai diikat sebagai parameter prepared statement.",
  },
];

const HARDENING = [
  {
    icon: Network,
    title: "Hanya localhost",
    description:
      "Port dipublikasikan sebagai 127.0.0.1:5000, bukan 0.0.0.0. Container tidak dapat dijangkau dari jaringan lain.",
  },
  {
    icon: UserRound,
    title: "Non-root",
    description:
      "Proses berjalan sebagai UID 10001. Jika aplikasi disusupi, penyerang tidak otomatis memegang hak root di dalam container.",
  },
  {
    icon: HardDrive,
    title: "Read-only root",
    description:
      "Filesystem root read-only. Hanya /tmp yang writable melalui tmpfs berukuran kecil dengan noexec, nosuid, dan nodev.",
  },
  {
    icon: LockKeyhole,
    title: "Capability dibuang",
    description:
      "cap_drop: ALL dan no-new-privileges menghapus jalur eskalasi kernel yang tidak dibutuhkan aplikasi web sederhana.",
  },
];

const TROUBLESHOOTING = [
  {
    problem: "Port 5000 sudah dipakai",
    solution:
      "Hentikan proses lain atau ubah port kiri pada docker-compose.yml menjadi 127.0.0.1:5001:5000, lalu akses port 5001.",
  },
  {
    problem: "docker compose tidak dikenali",
    solution:
      "Gunakan Docker Compose v2 (perintah docker compose) atau versi lama dengan docker-compose. Periksa dengan docker compose version.",
  },
  {
    problem: "Container langsung berhenti",
    solution:
      "Jalankan docker compose logs sqli-lab. Periksa pesan error, lalu pastikan image berhasil dibangun.",
  },
  {
    problem: "Respons 401 pada payload bypass",
    solution:
      "Pastikan kamu memanggil endpoint vulnerable, bukan secure. Endpoint secure memang menolak input yang tidak valid.",
  },
];

export default function LabPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-white/[0.06] pb-14 pt-12 sm:pb-16 sm:pt-16">
        <div
          className="pointer-events-none absolute -right-32 -top-40 h-[420px] w-[420px] rounded-full bg-emerald-400/[0.06] blur-3xl"
          aria-hidden="true"
        />
        <div className="container-shell relative">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div className="animate-fade-up">
              <div className="inline-flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-3 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-emerald-200/85">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  </span>
                  Local only
                </span>
                <span className="rounded-full border border-white/[0.09] bg-white/[0.025] px-3 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-slate-500">
                  Docker sandbox
                </span>
              </div>

              <h1 className="mt-5 font-display text-[2.4rem] font-semibold leading-[1.04] tracking-[-0.045em] text-white sm:text-5xl lg:text-[3.5rem]">
                Lab SQL injection
                <br />
                <span className="text-gradient">yang aman untuk dirusak.</span>
              </h1>
              <p className="mt-5 max-w-xl text-[14.5px] leading-relaxed text-slate-400">
                Satu container kecil berisi Flask dan SQLite. Dua endpoint
                berdampingan: satu sengaja rentan, satu diperbaiki dengan
                prepared statement. Semuanya berjalan di mesinmu sendiri dan
                hanya mendengarkan alamat loopback.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="#quickstart"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-400 px-5 py-3 text-[13px] font-semibold text-emerald-950 shadow-[0_0_36px_-12px_rgba(52,211,153,0.55)] transition hover:bg-emerald-300"
                >
                  Mulai dari quickstart
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/modules/06-sql-injection"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.025] px-5 py-3 text-[13px] font-medium text-slate-200 transition hover:border-white/20 hover:bg-white/[0.045]"
                >
                  Baca modul 06
                  <ArrowUpRight className="h-4 w-4 text-slate-400" />
                </Link>
              </div>

              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
                {[
                  "Hanya 127.0.0.1:5000",
                  "Non-root & read-only",
                  "Data fiktif",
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
            </div>

            <div className="animate-fade-in [animation-delay:150ms]">
              <div className="overflow-hidden rounded-2xl border border-white/[0.1] bg-[#050a12]/95 shadow-panel">
                <div className="flex items-center justify-between border-b border-white/[0.07] bg-white/[0.018] px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <span className="flex gap-1.5" aria-hidden="true">
                      <span className="h-2 w-2 rounded-full bg-rose-400/70" />
                      <span className="h-2 w-2 rounded-full bg-amber-400/70" />
                      <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
                    </span>
                    <span className="font-mono text-[10px] text-slate-500">
                      docker compose
                    </span>
                  </div>
                  <span className="rounded border border-white/[0.07] px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-wider text-slate-600">
                    v2
                  </span>
                </div>
                <div className="px-4 py-4 font-mono text-[10.5px] leading-[1.95]">
                  <p className="text-slate-300">
                    <span className="text-emerald-500">$</span> docker compose up
                    -d --build
                  </p>
                  <p className="mt-1 text-slate-600">
                    [+] Building 14.2s (10/10) FINISHED
                  </p>
                  <p className="text-slate-400">
                    <span className="text-emerald-400">✔</span> Network
                    sqli-lab_default Created
                  </p>
                  <p className="text-slate-400">
                    <span className="text-emerald-400">✔</span> Container
                    sqli-lab Started
                  </p>
                  <p className="mt-2 text-slate-500">
                    ports:{" "}
                    <span className="text-sky-300">127.0.0.1:5000</span>
                  </p>
                  <p className="text-slate-500">
                    user:{" "}
                    <span className="text-slate-300">10001:10001</span>
                  </p>
                  <p className="text-slate-500">
                    cap_drop:{" "}
                    <span className="text-slate-300">ALL</span>
                  </p>
                  <p className="text-slate-500">
                    read_only:{" "}
                    <span className="text-slate-300">true</span>
                  </p>
                  <p className="mt-2 flex items-center gap-1.5 text-emerald-500">
                    <span>$</span>
                    <span className="h-3.5 w-1.5 animate-caret bg-emerald-400/80" />
                  </p>
                </div>
                <div className="border-t border-white/[0.06] bg-white/[0.015] px-4 py-2.5 font-mono text-[8.5px] uppercase tracking-wider text-slate-600">
                  data fiktif · tanpa akses jaringan eksternal
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Simulasi browser"
            title="Coba dulu tanpa Docker."
            description="Simulasi ini berjalan sepenuhnya di peramban dan tidak mengirim data ke mana pun. Gunakan untuk memahami alur sebelum menjalankan container di mesinmu."
          />
          <LabSimulator />
        </div>
      </section>

      <section
        id="quickstart"
        className="scroll-mt-24 border-y border-white/[0.06] bg-ink-950/30 py-16 sm:py-20"
      >
        <div className="container-shell">
          <SectionHeading
            eyebrow="Quickstart"
            title="Jalankan container dalam empat langkah."
            description="Prasyarat: Docker Engine atau Docker Desktop yang aktif. Tidak perlu Python atau Flask di mesin host."
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="min-w-0 space-y-5">
              {[
                {
                  number: "01",
                  title: "Masuk ke folder lab",
                  body: (
                    <CommandBlock
                      title="terminal"
                      code={`$ cd docker-labs/sqli-lab
$ ls
# app.py  Dockerfile  docker-compose.yml  demo.py  requirements.txt`}
                    />
                  ),
                },
                {
                  number: "02",
                  title: "Bangun dan jalankan container",
                  body: (
                    <CommandBlock
                      title="terminal"
                      code={`$ docker compose up -d --build
$ docker compose ps
# port harus tampil sebagai 127.0.0.1:5000->5000/tcp`}
                    />
                  ),
                },
                {
                  number: "03",
                  title: "Pastikan lab sehat",
                  body: (
                    <CommandBlock
                      title="terminal"
                      code={`$ curl.exe -s http://127.0.0.1:5000/health
# PowerShell memakai curl.exe agar tidak bentrok dengan alias Invoke-WebRequest
$ curl -s http://127.0.0.1:5000/health
# macOS / Linux`}
                    />
                  ),
                },
                {
                  number: "04",
                  title: "Jalankan skenario perbandingan",
                  body: (
                    <CommandBlock
                      title="terminal"
                      code={`$ python demo.py
$ docker compose logs --tail 30 sqli-lab
$ docker compose down
# container, network, dan data sementara ikut dibersihkan`}
                    />
                  ),
                },
              ].map((step) => (
                <div
                  key={step.number}
                  className="relative rounded-2xl border border-white/[0.08] bg-ink-900/50 p-5 sm:p-6"
                >
                  <div className="flex items-start gap-4">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-emerald-400/20 bg-emerald-400/[0.06] font-mono text-[10px] text-emerald-300">
                      {step.number}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-[16px] font-semibold tracking-tight text-white">
                        {step.title}
                      </h3>
                      <div className="[&>div]:my-3 [&>div]:mb-0">{step.body}</div>
                    </div>
                  </div>
                </div>
              ))}

              <Callout type="info" title="Buka antarmuka lab">
                Setelah container berjalan, buka{" "}
                <a
                  href="http://127.0.0.1:5000"
                  target="_blank"
                  rel="noreferrer"
                  className="text-emerald-300 underline decoration-emerald-400/40 underline-offset-2"
                >
                  http://127.0.0.1:5000
                </a>{" "}
                di peramban untuk memakai formulir interaktif. Halaman tersebut
                hanya dapat diakses dari mesin yang menjalankan container.
              </Callout>
            </div>

            <div className="min-w-0 space-y-4">
              <div className="rounded-2xl border border-white/[0.08] bg-ink-900/50 p-5">
                <p className="flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.16em] text-slate-500">
                  <Database className="h-3.5 w-3.5" />
                  Akun fiktif
                </p>
                <div className="mt-4 space-y-3">
                  <div className="rounded-lg border border-white/[0.07] bg-black/25 px-3 py-2.5 font-mono text-[10.5px]">
                    <p className="text-slate-500">admin</p>
                    <p className="mt-0.5 text-slate-200">S3cr3tAdmin#2026</p>
                    <p className="mt-1 text-[9px] uppercase tracking-wider text-rose-300/70">
                      role: administrator
                    </p>
                  </div>
                  <div className="rounded-lg border border-white/[0.07] bg-black/25 px-3 py-2.5 font-mono text-[10.5px]">
                    <p className="text-slate-500">mahasiswa</p>
                    <p className="mt-0.5 text-slate-200">belajar123</p>
                    <p className="mt-1 text-[9px] uppercase tracking-wider text-emerald-300/70">
                      role: student
                    </p>
                  </div>
                </div>
                <p className="mt-3 text-[10px] leading-relaxed text-slate-600">
                  Kredensial ini hanya ada di dalam container lokal. Jangan
                  menyalinnya ke aplikasi nyata.
                </p>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-ink-900/50 p-5">
                <p className="flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.16em] text-slate-500">
                  <Terminal className="h-3.5 w-3.5" />
                  Endpoint
                </p>
                <ul className="mt-4 space-y-3">
                  {ENDPOINTS.map((endpoint) => (
                    <li key={`${endpoint.method}-${endpoint.path}`}>
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[9.5px]">
                        <span
                          className={
                            endpoint.method === "GET"
                              ? "text-sky-300"
                              : "text-amber-300"
                          }
                        >
                          {endpoint.method}
                        </span>
                        <span className="text-slate-300">{endpoint.path}</span>
                      </div>
                      <p className="mt-1 text-[10.5px] leading-relaxed text-slate-600">
                        {endpoint.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Perbandingan"
            title="Satu input, dua perilaku."
            description="Kedua endpoint menerima JSON yang sama. Perbedaannya ada pada cara kueri dibangun dan dijalankan."
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <CodeDiffViewer
              title="Flask + SQLite: string interpolation vs parameterized query"
              vulnerable={{
                filename: "app.py — vulnerable",
                language: "python",
                code: `payload = request.get_json(silent=True) or {}
username = str(payload.get("username", ""))
password = str(payload.get("password", ""))

# RENTAN: input menjadi bagian dari sintaks SQL
query = (
    "SELECT id, username, role FROM users "
    f"WHERE username = '{username}' AND password = '{password}'"
)
row = connection.execute(query).fetchone()
`,
              }}
              secure={{
                filename: "app.py — secure",
                language: "python",
                code: `payload = request.get_json(silent=True) or {}
username = str(payload.get("username", ""))
password = str(payload.get("password", ""))

# AMAN: struktur kueri tetap, nilai diikat sebagai parameter
query = (
    "SELECT id, username, role FROM users "
    "WHERE username = ? AND password = ?"
)
row = connection.execute(query, (username, password)).fetchone()
`,
              }}
            />

            <div className="space-y-4">
              <div className="rounded-2xl border border-rose-400/18 bg-rose-400/[0.03] p-5">
                <p className="flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.16em] text-rose-300">
                  <ShieldAlert className="h-3.5 w-3.5" />
                  Endpoint rentan
                </p>
                <div className="mt-3 rounded-lg border border-white/[0.06] bg-black/30 px-3 py-3 font-mono text-[10px] leading-relaxed text-slate-400">
                  <p>
                    username:{" "}
                    <span className="text-amber-200">
                      &apos; OR &apos;1&apos;=&apos;1&apos; --
                    </span>
                  </p>
                  <p>password: apa saja</p>
                  <p className="mt-2 text-rose-300/80">
                    → 200 OK · role: administrator
                  </p>
                </div>
                <p className="mt-3 text-[10.5px] leading-relaxed text-slate-500">
                  Kondisi OR selalu benar dan sisa kueri dikomentari. Autentikasi
                  dilewati sepenuhnya.
                </p>
              </div>

              <div className="rounded-2xl border border-emerald-400/18 bg-emerald-400/[0.03] p-5">
                <p className="flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.16em] text-emerald-300">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Endpoint aman
                </p>
                <div className="mt-3 rounded-lg border border-white/[0.06] bg-black/30 px-3 py-3 font-mono text-[10px] leading-relaxed text-slate-400">
                  <p>
                    username:{" "}
                    <span className="text-amber-200">
                      &apos; OR &apos;1&apos;=&apos;1&apos; --
                    </span>
                  </p>
                  <p>password: apa saja</p>
                  <p className="mt-2 text-emerald-300/80">
                    → 401 Unauthorized
                  </p>
                </div>
                <p className="mt-3 text-[10.5px] leading-relaxed text-slate-500">
                  Seluruh payload diperlakukan sebagai nilai string. Tidak ada
                  baris yang cocok.
                </p>
              </div>

              <Callout type="warning" title="Password di lab ini sengaja sederhana">
                Fokus lab adalah injeksi, sehingga kata sandi disimpan sebagai
                teks biasa di SQLite sementara. Aplikasi nyata wajib memakai
                Argon2id, session yang aman, rate limiting, dan least privilege
                pada akun basis data.
              </Callout>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-white/[0.08] bg-ink-900/50 p-4">
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-slate-500">
                Output demo.py — ringkas
              </p>
              <pre
                className="mt-3 overflow-x-auto font-mono text-[10px] leading-[1.9] text-slate-400"
                tabIndex={0}
                aria-label="Contoh output demo.py"
              >
                <code>{`[vulnerable] kredensial valid  -> 200 OK  admin
[vulnerable] payload bypass      -> 200 OK  admin
[secure]     kredensial valid  -> 200 OK  admin
[secure]     payload bypass      -> 401 Unauthorized`}</code>
              </pre>
            </div>
            <div className="rounded-xl border border-amber-400/15 bg-amber-400/[0.025] p-4">
              <p className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-amber-200/80">
                <TriangleAlert className="h-3 w-3" />
                Sebelum menguji
              </p>
              <p className="mt-2.5 text-[10.5px] leading-relaxed text-slate-500">
                Pastikan target yang kamu akses benar-benar{" "}
                <span className="text-slate-300">127.0.0.1:5000</span> milikmu
                sendiri. Payload pada lab ini tidak boleh dipakai terhadap sistem
                pihak lain, meskipun terlihat sederhana.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/[0.06] bg-ink-950/30 py-16 sm:py-20">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Hardening runtime"
            title="Lab pun menerapkan least privilege."
            description="Container sengaja dibuat rentan pada level aplikasi, tetapi tetap dibatasi pada level runtime. Ini memisahkan tujuan belajar dari risiko yang tidak perlu."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HARDENING.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/[0.08] bg-ink-900/50 p-5"
              >
                <span className="grid h-8 w-8 place-items-center rounded-lg border border-emerald-400/20 bg-emerald-400/[0.06] text-emerald-300">
                  <item.icon className="h-4 w-4" />
                </span>
                <h3 className="mt-3 text-[13px] font-semibold text-slate-200">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[10.5px] leading-relaxed text-slate-500">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <CodeDiffViewer
              title="docker-compose.yml — pembatasan runtime"
              vulnerable={{
                filename: "docker-compose.yml — risky",
                language: "yaml",
                code: `services:
  sqli-lab:
    ports:
      - "5000:5000"
    privileged: true
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock
`,
              }}
              secure={{
                filename: "docker-compose.yml — lab",
                language: "yaml",
                code: `services:
  sqli-lab:
    ports:
      - "127.0.0.1:5000:5000"
    user: "10001:10001"
    read_only: true
    tmpfs:
      - /tmp:size=16m,noexec,nosuid,nodev
    cap_drop:
      - ALL
    security_opt:
      - no-new-privileges:true
`,
              }}
            />
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-shell">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1fr]">
            <div className="rounded-2xl border border-white/[0.08] bg-ink-900/50 p-6">
              <h2 className="font-display text-xl font-semibold tracking-tight text-white">
                Bersihkan setelah selesai
              </h2>
              <p className="mt-2 text-[12px] leading-relaxed text-slate-400">
                Hentikan container dan hapus resource yang dibuat lab. Database
                berada di tmpfs sehingga data pengujian hilang saat container
                dihentikan.
              </p>
              <CommandBlock
                title="teardown"
                code={`$ docker compose down
$ docker compose down --rmi local
# opsi kedua juga menghapus image hasil build lokal`}
              />
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-ink-900/50 p-6">
              <h2 className="flex items-center gap-2 font-display text-xl font-semibold tracking-tight text-white">
                <Boxes className="h-4 w-4 text-slate-400" />
                Troubleshooting
              </h2>
              <dl className="mt-4 space-y-4">
                {TROUBLESHOOTING.map((item) => (
                  <div key={item.problem}>
                    <dt className="text-[11.5px] font-medium text-slate-200">
                      {item.problem}
                    </dt>
                    <dd className="mt-1 text-[10.5px] leading-relaxed text-slate-500">
                      {item.solution}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-emerald-400/15 bg-emerald-400/[0.03] px-5 py-5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
              <div>
                <p className="text-[12.5px] font-semibold text-emerald-100">
                  Sudah paham mekanismenya?
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
                  Lanjut ke modul 06 untuk membedah query, menulis perbaikan, dan
                  menyelesaikan kuis.
                </p>
              </div>
            </div>
            <Link
              href="/modules/06-sql-injection"
              className="group inline-flex shrink-0 items-center gap-2 rounded-lg bg-emerald-400 px-4 py-2.5 text-[12px] font-semibold text-emerald-950 transition hover:bg-emerald-300"
            >
              Buka modul SQL injection
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

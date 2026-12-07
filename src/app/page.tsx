import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ShieldAlert,
  ShieldCheck,
  X,
} from "lucide-react";
import { FeatureGrid } from "@/components/home/FeatureGrid";
import { Hero } from "@/components/home/Hero";
import { CurriculumRoadmap } from "@/components/home/CurriculumRoadmap";
import { ProgressSnapshot } from "@/components/home/ProgressSnapshot";
import { LabSimulator } from "@/components/mdx/LabSimulator";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MODULES, TOTAL_MINUTES } from "@/lib/modules";
import { formatMinutes } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
  openGraph: {
    url: "/",
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "CyberSec Interactive Academy — kurikulum keamanan siber Indonesia",
      },
    ],
  },
};

const MARQUEE_TOPICS = [
  "CIA Triad",
  "TCP/IP & TLS",
  "Linux Hardening",
  "Kriptografi Terapan",
  "OWASP Top 10",
  "SQL Injection",
  "XSS & CSRF",
  "Broken Access Control",
  "Container Security",
  "Sigma Rules",
  "Incident Response",
  "DevSecOps & AI",
];

const ETHICS_DO = [
  "Uji hanya lab lokal milikmu atau sistem dengan izin tertulis.",
  "Dokumentasikan scope dan berhenti saat berada di luar batas.",
  "Laporkan temuan secara bertanggung jawab dan rahasia.",
  "Minimalkan akses serta data yang digunakan saat belajar.",
];

const ETHICS_DONT = [
  "Memindai domain publik tanpa izin, apa pun alasannya.",
  "Memakai data pelanggan nyata untuk latihan.",
  "Menyembunyikan temuan atau memperluas akses secara diam-diam.",
  "Membagikan teknik untuk menyakiti orang lain.",
];

export default function HomePage() {
  return (
    <>
      <Hero />

      <div className="relative border-y border-white/[0.06] bg-white/[0.01] py-4">
        <div className="marquee-mask overflow-hidden">
          <div className="flex w-max animate-marquee items-center hover:[animation-play-state:paused]">
            {[...MARQUEE_TOPICS, ...MARQUEE_TOPICS].map((topic, index) => (
              <div
                key={`${topic}-${index}`}
                className="flex items-center whitespace-nowrap font-mono text-[9.5px] uppercase tracking-[0.2em] text-slate-500"
              >
                <span
                  className="mx-6 h-1 w-1 rotate-45 bg-emerald-400/40"
                  aria-hidden="true"
                />
                {topic}
              </div>
            ))}
          </div>
        </div>
      </div>

      <FeatureGrid />

      <section
        id="kurikulum"
        className="relative border-t border-white/[0.05] bg-ink-950/30 py-20 sm:py-24"
      >
        <div className="container-shell">
          <SectionHeading
            eyebrow="Peta jalan"
            title={
              <>
                Tiga tingkat. Dua belas modul.
                <br className="hidden sm:block" /> Satu jalur yang jelas.
              </>
            }
            description="Mulai dari cara sistem bekerja, bergerak ke pengujian dan penambalan aplikasi web, lalu tutup dengan deteksi, forensik, dan arsitektur aman."
            action={
              <Link
                href="/modules"
                className="group inline-flex items-center gap-2 rounded-lg border border-white/[0.1] bg-white/[0.025] px-4 py-2.5 text-[12px] font-medium text-slate-300 transition hover:border-emerald-400/30 hover:text-emerald-200"
              >
                Lihat semua modul
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            }
          />

          <CurriculumRoadmap />

          <p className="mt-5 text-center font-mono text-[10px] text-slate-600">
            {MODULES.length} modul ·{" "}
            <span className="text-slate-500">{formatMinutes(TOTAL_MINUTES)}</span>{" "}
            materi terstruktur · akses selamanya
          </p>
        </div>
      </section>

      <section id="lab-interaktif" className="overflow-hidden py-20 sm:py-24">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Lab interaktif"
            title={
              <>
                Coba SQL injection.
                <br className="hidden sm:block" /> Tanpa menyentuh server siapa pun.
              </>
            }
            description="Simulasi ini berjalan sepenuhnya di peramban dengan data fiktif. Bandingkan kueri yang dirangkai sebagai string dengan prepared statement, lalu lihat dampaknya pada respons autentikasi."
            action={
              <Link
                href="/modules/06-sql-injection"
                className="group inline-flex items-center gap-2 rounded-lg border border-white/[0.1] bg-white/[0.025] px-4 py-2.5 text-[12px] font-medium text-slate-300 transition hover:border-emerald-400/30 hover:text-emerald-200"
              >
                Pelajari di modul 06
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            }
          />

          <div className="relative">
            <div
              className="pointer-events-none absolute -inset-6 -z-10 rounded-[2rem] bg-emerald-400/[0.035] blur-3xl"
              aria-hidden="true"
            />
            <LabSimulator />
          </div>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="inline-flex items-start gap-2 text-[10.5px] leading-relaxed text-slate-500">
              <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300/70" />
              Payload di sini hanya untuk simulasi lokal. Pengujian sistem nyata
              memerlukan izin tertulis dan scope yang jelas.
            </p>
            <Link
              href="/lab"
              className="group inline-flex shrink-0 items-center gap-1.5 font-mono text-[10px] text-slate-500 transition hover:text-emerald-300"
            >
              buka lab docker
              <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y border-white/[0.05] bg-white/[0.008] py-20 sm:py-24">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Progres belajar"
            title="Jejak belajar yang tidak hilang di tengah jalan."
            description="Setiap kuis yang lulus menandai modul selesai. Pantau persentase, level yang tuntas, dan modul berikutnya — semuanya tersimpan lokal tanpa akun."
            action={
              <Link
                href="/progres"
                className="group inline-flex items-center gap-2 rounded-lg border border-white/[0.1] bg-white/[0.025] px-4 py-2.5 text-[12px] font-medium text-slate-300 transition hover:border-emerald-400/30 hover:text-emerald-200"
              >
                Buka dasbor progres
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            }
          />
          <ProgressSnapshot />
        </div>
      </section>

      <section id="etika" className="py-20 sm:py-24">
        <div className="container-shell">
          <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-900/50 p-6 sm:p-10 lg:p-12">
            <div
              className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-emerald-400/[0.05] blur-3xl"
              aria-hidden="true"
            />

            <div className="relative grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
              <div>
                <p className="eyebrow">
                  <span className="h-px w-5 bg-emerald-400/60" aria-hidden="true" />
                  Kode etik
                </p>
                <h2 className="mt-4 font-display text-[2rem] font-semibold leading-[1.12] tracking-[-0.03em] text-white sm:text-4xl">
                  Kemampuan tanpa etika bukan kompetensi.
                </h2>
                <p className="mt-4 max-w-lg text-[13.5px] leading-relaxed text-slate-400">
                  Seluruh materi di platform ini dirancang untuk pertahanan
                  siber. Teknik yang sama dapat melukai bila dipakai tanpa izin,
                  sehingga batas etika diajarkan sejak modul pertama — bukan
                  sebagai lampiran.
                </p>

                <blockquote className="mt-6 border-l-2 border-emerald-400/40 pl-4">
                  <p className="font-display text-[15px] font-medium leading-relaxed text-slate-200">
                    &ldquo;Belajar menyerang hanya bermakna jika tujuanmu
                    melindungi.&rdquo;
                  </p>
                </blockquote>

                <div className="mt-6 inline-flex items-center gap-2 rounded-lg border border-emerald-400/15 bg-emerald-400/[0.035] px-3 py-2">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" />
                  <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-emerald-200/75">
                    Defensive security by design
                  </span>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-emerald-400/15 bg-emerald-400/[0.025] p-5">
                  <p className="flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.16em] text-emerald-300">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Lakukan
                  </p>
                  <ul className="mt-4 space-y-3">
                    {ETHICS_DO.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[11px] leading-relaxed text-slate-400"
                      >
                        <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full border border-emerald-400/25 bg-emerald-400/[0.07]">
                          <Check className="h-2.5 w-2.5 text-emerald-300" />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-rose-400/15 bg-rose-400/[0.02] p-5">
                  <p className="flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.16em] text-rose-300">
                    <ShieldAlert className="h-3.5 w-3.5" />
                    Jangan
                  </p>
                  <ul className="mt-4 space-y-3">
                    {ETHICS_DONT.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[11px] leading-relaxed text-slate-400"
                      >
                        <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full border border-rose-400/25 bg-rose-400/[0.06]">
                          <X className="h-2.5 w-2.5 text-rose-300" />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <p className="relative mt-8 border-t border-white/[0.06] pt-4 text-[10.5px] leading-relaxed text-slate-600">
              Materi mengacu pada praktik keamanan defensif dan hukum yang
              berlaku di Indonesia. Jika menemukan kerentanan pada sistem pihak
              lain, ikuti kebijakan disclosure yang berlaku dan jangan mengakses
              data lebih jauh dari yang diperlukan untuk membuktikan temuan.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-20 sm:pb-24">
        <div className="container-shell">
          <div className="relative overflow-hidden rounded-3xl border border-emerald-400/15 bg-gradient-to-br from-emerald-400/[0.09] via-ink-850 to-ink-900 px-6 py-12 text-center sm:px-12 sm:py-16">
            <div
              className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-emerald-400/[0.07]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.03]"
              aria-hidden="true"
            />

            <div className="relative">
              <p className="eyebrow justify-center">
                <span className="h-px w-5 bg-emerald-400/60" aria-hidden="true" />
                Mulai sekarang
              </p>
              <h2 className="mx-auto mt-4 max-w-2xl font-display text-[2.1rem] font-semibold leading-[1.08] tracking-[-0.035em] text-white sm:text-5xl">
                Satu modul hari ini.
                <br />
                <span className="text-gradient">Pertahanan yang lebih baik besok.</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-[13px] leading-relaxed text-slate-400">
                Tidak perlu akun atau instalasi untuk memulai. Buka modul
                pertama, pahami fondasinya, dan biarkan progresmu tumbuh dari
                sana.
              </p>
              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  href="/modules/01-cia-triad-threat-modeling"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-400 px-5 py-3.5 text-[13px] font-semibold text-emerald-950 shadow-[0_0_36px_-12px_rgba(52,211,153,0.55)] transition hover:bg-emerald-300"
                >
                  Mulai modul pertama
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/lab"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.025] px-5 py-3.5 text-[13px] font-medium text-slate-200 transition hover:border-white/20 hover:bg-white/[0.045]"
                >
                  Siapkan lab Docker
                </Link>
              </div>
              <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.16em] text-slate-600">
                Tanpa akun · progres lokal · materi berbahasa Indonesia
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

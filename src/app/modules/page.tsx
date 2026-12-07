import type { Metadata } from "next";
import {
  BookOpen,
  Clock3,
  GraduationCap,
  ListChecks,
  ShieldCheck,
} from "lucide-react";
import { ModuleBrowser } from "@/components/modules/ModuleBrowser";
import { MODULES, TOTAL_MINUTES, TOTAL_QUIZ_QUESTIONS } from "@/lib/modules";
import { formatMinutes } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Semua Modul",
  description:
    "Jelajahi 12 modul keamanan siber dari level Pemula hingga Mahir: jaringan, Linux, kriptografi, SQL injection, keamanan klien, akses API, container, threat hunting, forensik, dan DevSecOps.",
  alternates: {
    canonical: "/modules",
  },
  openGraph: {
    title: "Semua Modul CyberSec Interactive Academy",
    description:
      "Jelajahi 12 modul keamanan siber dari level Pemula hingga Mahir.",
    url: "/modules",
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "CyberSec Interactive Academy — Semua Modul",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Semua Modul CyberSec Interactive Academy",
    description:
      "Jelajahi 12 modul keamanan siber dari level Pemula hingga Mahir.",
    images: ["/opengraph-image.png"],
  },
};

const STATS = [
  {
    icon: BookOpen,
    value: `${MODULES.length}`,
    label: "Modul terstruktur",
  },
  {
    icon: GraduationCap,
    value: "3",
    label: "Tingkat kesulitan",
  },
  {
    icon: ListChecks,
    value: `${TOTAL_QUIZ_QUESTIONS}`,
    label: "Soal evaluasi",
  },
  {
    icon: Clock3,
    value: formatMinutes(TOTAL_MINUTES),
    label: "Total materi",
  },
];

export default function ModulesPage() {
  return (
    <div className="pb-20 pt-12 sm:pt-16">
      <div className="container-shell">
        <div className="max-w-3xl animate-fade-up">
          <p className="eyebrow">
            <span className="h-px w-5 bg-emerald-400/60" aria-hidden="true" />
            Kurikulum lengkap
          </p>
          <h1 className="mt-4 font-display text-[2.4rem] font-semibold leading-[1.05] tracking-[-0.04em] text-white sm:text-5xl lg:text-[3.4rem]">
            Dua belas modul.
            <br className="hidden sm:block" />{" "}
            <span className="text-gradient">Satu jalur pertahanan.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-[14.5px] leading-relaxed text-slate-400">
            Setiap modul memuat konsep inti, contoh kode rentan dan aman,
            simulasi lokal, serta kuis bersyarat lulus 100%. Mulai dari fondasi
            atau langsung lompat ke topik yang paling relevan dengan pekerjaanmu.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-white/[0.08] bg-ink-900/50 px-4 py-3.5"
            >
              <stat.icon className="h-4 w-4 text-emerald-400/80" />
              <p className="mt-2.5 font-display text-lg font-semibold tracking-tight text-white">
                {stat.value}
              </p>
              <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-slate-600">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex items-start gap-2.5 rounded-xl border border-emerald-400/12 bg-emerald-400/[0.025] px-4 py-3">
          <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-300/80" />
          <p className="text-[11px] leading-relaxed text-slate-500">
            Urutan modul dirancang saling menopang. Level Menengah mengasumsikan
            pemahaman dasar dari level Pemula, dan level Mahir menggunakan
            konteks dari kedua level sebelumnya. Progres hanya tersimpan di
            browser ini.
          </p>
        </div>

        <div className="mt-10">
          <ModuleBrowser />
        </div>
      </div>
    </div>
  );
}

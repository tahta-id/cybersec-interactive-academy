import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { ProgressDashboard } from "@/components/modules/ProgressDashboard";

export const metadata: Metadata = {
  title: "Dasbor Progres",
  description:
    "Pantau modul yang telah selesai, level yang tuntas, pencapaian, dan langkah belajar berikutnya. Progres disimpan secara lokal di browser.",
  alternates: {
    canonical: "/progres",
  },
  openGraph: {
    title: "Dasbor Progres CyberSec Interactive Academy",
    description:
      "Pantau modul selesai, soal lemah, pencapaian, dan langkah belajar berikutnya.",
    url: "/progres",
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "CyberSec Interactive Academy — Dasbor Progres",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dasbor Progres CyberSec Interactive Academy",
    description:
      "Pantau modul selesai, soal lemah, pencapaian, dan langkah belajar berikutnya.",
    images: ["/opengraph-image.png"],
  },
};

export default function ProgressPage() {
  return (
    <div className="pb-20 pt-12 sm:pt-16">
      <div className="container-shell">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl animate-fade-up">
            <p className="eyebrow">
              <span className="h-px w-5 bg-emerald-400/60" aria-hidden="true" />
              Ruang belajar
            </p>
            <h1 className="mt-4 font-display text-[2.3rem] font-semibold leading-[1.06] tracking-[-0.04em] text-white sm:text-5xl">
              Progresmu,
              <br className="hidden sm:block" />{" "}
              <span className="text-gradient">tanpa perlu akun.</span>
            </h1>
            <p className="mt-4 max-w-xl text-[14px] leading-relaxed text-slate-400">
              Setiap kuis dengan skor sempurna menandai satu modul selesai.
              Dasbor ini merangkum perjalananmu, menunjukkan level yang telah
              tuntas, dan merekomendasikan modul berikutnya.
            </p>
          </div>

          <Link
            href="/modules"
            className="group inline-flex w-fit shrink-0 items-center gap-2 rounded-lg border border-white/[0.1] bg-white/[0.025] px-4 py-2.5 text-[12px] font-medium text-slate-300 transition hover:border-emerald-400/30 hover:text-emerald-200"
          >
            Jelajahi semua modul
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="mt-9">
          <ProgressDashboard />
        </div>

        <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-white/[0.07] bg-white/[0.015] px-4 py-3">
          <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400/75" />
          <p className="text-[10.5px] leading-relaxed text-slate-500">
            Progres disimpan di <code>localStorage</code> dengan kunci{" "}
            <code>cybersec-academy:progress:v1</code>. Tidak ada akun, cookie
            pelacak, atau pengiriman data ke server. Membersihkan data situs atau
            memakai mode privat akan memulai progres dari awal.
          </p>
        </div>
      </div>
    </div>
  );
}

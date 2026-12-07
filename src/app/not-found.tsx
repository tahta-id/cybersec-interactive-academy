import Link from "next/link";
import { ArrowLeft, ArrowRight, Compass, ShieldQuestion } from "lucide-react";
import { MODULES } from "@/lib/modules";

export default function NotFound() {
  return (
    <div className="container-shell flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
      <span className="grid h-14 w-14 place-items-center rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.06]">
        <ShieldQuestion className="h-7 w-7 text-emerald-300" />
      </span>
      <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.24em] text-emerald-300/80">
        Error 404 · route not found
      </p>
      <h1 className="mt-3 max-w-lg font-display text-[2.2rem] font-semibold leading-[1.08] tracking-[-0.04em] text-white sm:text-4xl">
        Halaman ini tidak ada di peta.
      </h1>
      <p className="mt-3 max-w-md text-[13px] leading-relaxed text-slate-400">
        Tautan mungkin salah ketik atau modul sudah dipindahkan. Kembali ke
        kurikulum dan pilih jalur yang ingin kamu pelajari.
      </p>
      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/modules"
          className="group inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-400 px-5 py-3 text-[12.5px] font-semibold text-emerald-950 transition hover:bg-emerald-300"
        >
          <Compass className="h-4 w-4" />
          Lihat semua modul
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.025] px-5 py-3 text-[12.5px] font-medium text-slate-200 transition hover:border-white/20 hover:bg-white/[0.045]"
        >
          <ArrowLeft className="h-4 w-4 text-slate-400" />
          Kembali ke beranda
        </Link>
      </div>
      <p className="mt-8 font-mono text-[9.5px] text-slate-600">
        {MODULES.length} modul · 3 level · satu jalur belajar
      </p>
    </div>
  );
}

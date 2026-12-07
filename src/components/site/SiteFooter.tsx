import Link from "next/link";
import { ArrowUpRight, ShieldCheck, Terminal } from "lucide-react";
import { BrandLogo } from "@/components/site/BrandLogo";

const exploreLinks = [
  { href: "/#kurikulum", label: "Peta kurikulum" },
  { href: "/modules", label: "Semua modul" },
  { href: "/lab", label: "Lab Docker" },
  { href: "/progres", label: "Dasbor progres" },
];

const trackLinks = [
  { href: "/modules/01-cia-triad-threat-modeling", label: "Level Pemula" },
  { href: "/modules/05-recon-vulnerability-scanning", label: "Level Menengah" },
  { href: "/modules/09-privilege-escalation-container-security", label: "Level Mahir" },
];

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-white/[0.07]">
      <div className="container-shell py-14 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.7fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <BrandLogo />
            <p className="mt-5 text-sm leading-relaxed text-slate-400">
              Platform belajar keamanan siber berbahasa Indonesia dengan
              kurikulum bertingkat, lab interaktif, dan evaluasi terukur.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-emerald-300">
                <ShieldCheck className="h-3 w-3" />
                Defensive by design
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                <Terminal className="h-3 w-3" />
                Local-first lab
              </span>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
              Jelajahi
            </h3>
            <ul className="mt-4 space-y-3">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1 text-sm text-slate-400 transition hover:text-emerald-300"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
              Jalur belajar
            </h3>
            <ul className="mt-4 space-y-3">
              {trackLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1 text-sm text-slate-400 transition hover:text-emerald-300"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
              Prinsip
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li>Pendidikan defensif</li>
              <li>Lab terisolasi</li>
              <li>Izin sebelum uji</li>
              <li>Disclosure bertanggung jawab</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 rounded-xl border border-amber-400/15 bg-amber-400/[0.035] px-4 py-3">
          <p className="text-xs leading-relaxed text-amber-200/65">
            <span className="font-semibold text-amber-200/90">Catatan etika:</span>{" "}
            Seluruh teknik pada platform ini ditujukan untuk pembelajaran dan
            pertahanan. Pengujian hanya boleh dilakukan pada sistem milik sendiri
            atau sistem dengan otorisasi tertulis yang jelas.
          </p>
        </div>
      </div>

      <div className="border-t border-white/[0.06]">
        <div className="container-shell flex flex-col items-start justify-between gap-3 py-5 text-[11px] text-slate-500 sm:flex-row sm:items-center">
          <p className="font-mono">
            © 2026 CyberSec Interactive Academy
            <span className="mx-2 text-slate-700">/</span>
            Dibangun dengan Next.js, Tailwind CSS &amp; MDX
          </p>
          <p className="inline-flex items-center gap-2 font-mono">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            Belajar. Uji. Pertahankan.
          </p>
        </div>
      </div>
    </footer>
  );
}

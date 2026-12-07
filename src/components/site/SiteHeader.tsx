"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/site/BrandLogo";
import { ProgressRing } from "@/components/ui/ProgressRing";
import { useProgress } from "@/hooks/useProgress";
import { MODULES } from "@/lib/modules";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/#kurikulum", label: "Kurikulum" },
  { href: "/modules", label: "Modul" },
  { href: "/lab", label: "Lab" },
  { href: "/progres", label: "Progres" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { completedCount, ready } = useProgress();
  const [open, setOpen] = useState(false);
  const total = MODULES.length;
  const percent = Math.round((completedCount / total) * 100);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const isActive = (href: string) => {
    if (href === "/#kurikulum") return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#04080f]/80 backdrop-blur-xl">
      <div className="container-shell flex h-[72px] items-center justify-between gap-5">
        <BrandLogo />

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Navigasi utama">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={cn(
                "rounded-full px-3.5 py-2 text-[13.5px] font-medium transition-colors",
                isActive(link.href)
                  ? "bg-white/[0.06] text-white"
                  : "text-slate-400 hover:bg-white/[0.03] hover:text-slate-100",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href="/progres"
            className="hidden items-center gap-2 rounded-full border border-white/[0.09] bg-white/[0.025] py-1.5 pl-1.5 pr-3 transition hover:border-emerald-400/30 hover:bg-emerald-400/[0.04] md:flex"
          >
            <span className="sr-only">Progres belajar</span>
            <span aria-hidden="true">
              <ProgressRing value={percent} size={26} strokeWidth={2.5} />
            </span>
            <span className="font-mono text-[11px] font-medium text-slate-300">
              {ready ? completedCount : 0}
              <span className="text-slate-500">/{total}</span>
            </span>
            <span className="sr-only">modul</span>
          </Link>

          <Link
            href="/modules/01-cia-triad-threat-modeling"
            className="group hidden items-center gap-1.5 rounded-full bg-emerald-400 px-4 py-2.5 text-[13px] font-semibold text-emerald-950 shadow-[0_0_24px_-8px_rgba(52,211,153,0.5)] transition hover:bg-emerald-300 sm:inline-flex"
          >
            Mulai belajar
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-slate-300 transition hover:bg-white/[0.05] hover:text-white lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Tutup menu" : "Buka menu"}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="absolute inset-x-0 top-full border-b border-white/[0.08] bg-[#04080f]/95 shadow-panel backdrop-blur-xl lg:hidden"
        >
          <nav
            className="container-shell flex flex-col gap-1 py-5"
            aria-label="Navigasi seluler"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition",
                  isActive(link.href)
                    ? "bg-white/[0.06] text-white"
                    : "text-slate-300 hover:bg-white/[0.04]",
                )}
              >
                {link.label}
                <ArrowUpRight className="h-4 w-4 text-slate-500" />
              </Link>
            ))}

            <div className="mt-3 rounded-xl border border-white/[0.08] bg-white/[0.02] p-4">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Progres belajar</span>
                <span className="font-mono text-emerald-300">
                  {completedCount}/{total} modul
                </span>
              </div>
              <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-teal-300 transition-all duration-700"
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>

            <Link
              href="/modules/01-cia-triad-threat-modeling"
              onClick={() => setOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-emerald-400 px-4 py-3 text-sm font-semibold text-emerald-950 transition hover:bg-emerald-300"
            >
              Mulai belajar
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

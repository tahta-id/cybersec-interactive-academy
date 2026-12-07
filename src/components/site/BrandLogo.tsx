import Link from "next/link";
import { cn } from "@/lib/utils";

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
      className={cn("h-full w-full", className)}
    >
      <path
        d="M22 2.8 38.4 12v20L22 41.2 5.6 32V12L22 2.8Z"
        fill="#07130f"
        stroke="url(#brand-stroke)"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M22 2.8 38.4 12 22 21.2 5.6 12 22 2.8Z"
        fill="rgba(52, 211, 153, 0.14)"
        stroke="rgba(110, 231, 183, 0.22)"
        strokeWidth="0.8"
        strokeLinejoin="round"
      />
      <path
        d="m15.2 19.3 5.4 4.3-5.4 4.3"
        stroke="#6ee7b7"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M23 28.2h6.2"
        stroke="#34d399"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient
          id="brand-stroke"
          x1="6"
          y1="5"
          x2="39"
          y2="40"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#6ee7b7" />
          <stop offset="0.55" stopColor="#34d399" />
          <stop offset="1" stopColor="#0f766e" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function BrandLogo({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  return (
    <Link
      href="/"
      className={cn("group flex items-center gap-3", className)}
      aria-label="CyberSec Interactive Academy — beranda"
    >
      <span className="relative block h-10 w-10 shrink-0 drop-shadow-[0_0_14px_rgba(52,211,153,0.22)] transition duration-300 group-hover:drop-shadow-[0_0_20px_rgba(52,211,153,0.38)]">
        <BrandMark />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[17px] font-bold tracking-[-0.02em] text-white">
          CyberSec<span className="text-emerald-400">.</span>
        </span>
        {!compact ? (
          <span className="mt-1.5 font-mono text-[8.5px] font-medium uppercase tracking-[0.34em] text-slate-500">
            Interactive Academy
          </span>
        ) : null}
      </span>
    </Link>
  );
}

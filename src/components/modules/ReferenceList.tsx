import { BookOpenCheck, ExternalLink } from "lucide-react";
import type { ModuleReference } from "@/lib/module-resources";

export function ReferenceList({ references }: { references: ModuleReference[] }) {
  return (
    <section
      className="my-8 rounded-2xl border border-white/[0.08] bg-ink-900/40 p-4 sm:p-5"
      aria-labelledby="module-references"
    >
      <p className="flex items-center gap-2 font-mono text-[9.5px] font-semibold uppercase tracking-[0.16em] text-sky-300/85">
        <BookOpenCheck className="h-3.5 w-3.5" />
        Sumber resmi & lanjutan
      </p>
      <h2 id="module-references" className="mt-2 text-lg font-semibold text-white">
        Referensi terkait
      </h2>
      <ul className="mt-4 space-y-2.5">
        {references.map((reference) => (
          <li key={reference.url}>
            <a
              href={reference.url}
              target="_blank"
              rel="noreferrer noopener"
              className="group flex items-start justify-between gap-3 rounded-lg border border-white/[0.07] bg-white/[0.015] px-3.5 py-3 text-[12px] leading-relaxed text-slate-300 transition hover:border-sky-400/25 hover:bg-sky-400/[0.025] hover:text-white"
            >
              <span>
                <span className="block font-medium">{reference.title}</span>
                <span className="mt-1 block text-[10.5px] text-slate-500">
                  {reference.publisher}
                </span>
              </span>
              <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-600 transition group-hover:text-sky-300" />
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-[10.5px] leading-relaxed text-slate-500">
        Sumber eksternal dibuka hanya jika Anda memilihnya. Periksa versi,
        tanggal, dan konteks organisasi sebelum menerapkan panduan.
      </p>
    </section>
  );
}

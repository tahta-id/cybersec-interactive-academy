import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { MDXProps } from "mdx/types";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Clock3,
  FlaskConical,
  ListChecks,
  ShieldAlert,
  Target,
} from "lucide-react";
import Module01 from "@content/modules/01-cia-triad-threat-modeling.mdx";
import Module02 from "@content/modules/02-jaringan-protokol-web.mdx";
import Module03 from "@content/modules/03-linux-hardening-manajemen-akses.mdx";
import Module04 from "@content/modules/04-kriptografi-terapan.mdx";
import Module05 from "@content/modules/05-recon-vulnerability-scanning.mdx";
import Module06 from "@content/modules/06-sql-injection.mdx";
import Module07 from "@content/modules/07-client-side-security.mdx";
import Module08 from "@content/modules/08-broken-access-control-jwt.mdx";
import Module09 from "@content/modules/09-privilege-escalation-container-security.mdx";
import Module10 from "@content/modules/10-threat-hunting-siem.mdx";
import Module11 from "@content/modules/11-incident-response-forensics.mdx";
import Module12 from "@content/modules/12-devsecops-ai-llm-security.mdx";
import { ModuleQuiz } from "@/components/modules/ModuleQuiz";
import { ModuleSidebar } from "@/components/modules/ModuleSidebar";
import { PracticeCard } from "@/components/modules/PracticeCard";
import { ReferenceList } from "@/components/modules/ReferenceList";
import { LevelBadge } from "@/components/ui/LevelBadge";
import {
  MODULE_REFERENCES,
  PRACTICAL_CHECKPOINTS,
} from "@/lib/module-resources";
import {
  LEVEL_ACCENTS,
  MODULES,
  getAdjacentModules,
  getLevelInfo,
  getModuleBySlug,
  getModulesByLevel,
} from "@/lib/modules";
import { cn, padNumber } from "@/lib/utils";

const MODULE_CONTENT: Record<string, (props: MDXProps) => React.JSX.Element> = {
  "01-cia-triad-threat-modeling": Module01,
  "02-jaringan-protokol-web": Module02,
  "03-linux-hardening-manajemen-akses": Module03,
  "04-kriptografi-terapan": Module04,
  "05-recon-vulnerability-scanning": Module05,
  "06-sql-injection": Module06,
  "07-client-side-security": Module07,
  "08-broken-access-control-jwt": Module08,
  "09-privilege-escalation-container-security": Module09,
  "10-threat-hunting-siem": Module10,
  "11-incident-response-forensics": Module11,
  "12-devsecops-ai-llm-security": Module12,
};

interface ModulePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return MODULES.map((module) => ({ slug: module.slug }));
}

export async function generateMetadata({
  params,
}: ModulePageProps): Promise<Metadata> {
  const { slug } = await params;
  const module = getModuleBySlug(slug);

  if (!module) {
    return { title: "Modul tidak ditemukan" };
  }

  const canonical = `/modules/${module.slug}`;
  return {
    title: module.title,
    description: module.summary,
    openGraph: {
      title: module.title,
      description: module.summary,
      type: "article",
      locale: "id_ID",
      url: canonical,
      images: [
        {
          url: "/opengraph-image.png",
          width: 1200,
          height: 630,
          alt: `CyberSec Interactive Academy — ${module.title}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: module.title,
      description: module.summary,
      images: ["/opengraph-image.png"],
    },
    alternates: {
      canonical,
    },
  };
}

export default async function ModulePage({ params }: ModulePageProps) {
  const { slug } = await params;
  const module = getModuleBySlug(slug);

  if (!module) {
    notFound();
  }

  const Content = MODULE_CONTENT[module.slug];

  if (!Content) {
    notFound();
  }

  const level = getLevelInfo(module.level);
  const accent = LEVEL_ACCENTS[level.accent];
  const levelModules = getModulesByLevel(module.level);
  const { previous, next } = getAdjacentModules(module.slug);
  const isLabModule = module.slug === "06-sql-injection";

  return (
    <>
      <section className="relative overflow-hidden border-b border-white/[0.06]">
        <div
          className={cn(
            "pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b opacity-[0.12]",
            accent.gradient,
          )}
          aria-hidden="true"
        />
        <div className="container-shell relative py-9 sm:py-12">
          <nav
            className="flex flex-wrap items-center gap-1.5 font-mono text-[10px] text-slate-500"
            aria-label="Breadcrumb"
          >
            <Link href="/modules" className="transition hover:text-emerald-300">
              Modul
            </Link>
            <ChevronRight className="h-3 w-3 text-slate-700" />
            <span className={accent.text}>{module.level}</span>
            <ChevronRight className="h-3 w-3 text-slate-700" />
            <span className="text-slate-400">Modul {padNumber(module.order)}</span>
          </nav>

          <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_280px] lg:items-end">
            <div className="animate-fade-up">
              <div className="flex flex-wrap items-center gap-2.5">
                <LevelBadge level={module.level} />
                <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-slate-600">
                  {level.kicker}
                </span>
                {isLabModule ? (
                  <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/20 bg-amber-400/[0.06] px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-wider text-amber-200/80">
                    <FlaskConical className="h-2.5 w-2.5" />
                    Lab interaktif
                  </span>
                ) : null}
              </div>

              <h1 className="mt-4 max-w-3xl font-display text-[2.1rem] font-semibold leading-[1.07] tracking-[-0.04em] text-white sm:text-[2.9rem]">
                {module.title}
              </h1>
              <p className="mt-4 max-w-2xl text-[14px] leading-relaxed text-slate-400">
                {module.summary}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {module.topics.map((topic) => (
                  <span
                    key={topic}
                    className="rounded border border-white/[0.07] bg-white/[0.02] px-2 py-0.5 font-mono text-[9px] text-slate-500"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>

            <div className="animate-fade-in [animation-delay:120ms]">
              <div className="rounded-xl border border-white/[0.08] bg-ink-900/55 p-4 backdrop-blur-sm">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="flex items-center gap-1.5 font-mono text-[8.5px] uppercase tracking-wider text-slate-600">
                      <Clock3 className="h-3 w-3" />
                      Durasi
                    </p>
                    <p className="mt-1 text-[12px] font-medium text-slate-200">
                      {module.duration}
                    </p>
                  </div>
                  <div>
                    <p className="flex items-center gap-1.5 font-mono text-[8.5px] uppercase tracking-wider text-slate-600">
                      <ListChecks className="h-3 w-3" />
                      Evaluasi
                    </p>
                    <p className="mt-1 text-[12px] font-medium text-slate-200">
                      {module.quiz.length} soal
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[8.5px] uppercase tracking-wider text-slate-600">
                      Level
                    </p>
                    <p className="mt-1 text-[12px] font-medium text-slate-200">
                      {module.level}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[8.5px] uppercase tracking-wider text-slate-600">
                      Posisi
                    </p>
                    <p className="mt-1 text-[12px] font-medium text-slate-200">
                      {padNumber(module.order)} / {MODULES.length}
                    </p>
                  </div>
                </div>

                {isLabModule ? (
                  <Link
                    href="/lab"
                    className="group mt-3.5 flex items-center justify-between gap-2 rounded-lg border border-amber-400/20 bg-amber-400/[0.05] px-3 py-2 text-[10.5px] font-medium text-amber-200/90 transition hover:bg-amber-400/[0.09]"
                  >
                    Buka panduan lab Docker
                    <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container-shell py-10 sm:py-12">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_288px]">
          <div className="min-w-0">
            <div className="rounded-2xl border border-white/[0.08] bg-ink-900/45 px-5 py-6 sm:px-8 sm:py-8 lg:px-10">
              <div className="mb-8 rounded-xl border border-white/[0.07] bg-white/[0.02] p-4 sm:p-5">
                <p className="flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.16em] text-emerald-300/85">
                  <Target className="h-3.5 w-3.5" />
                  Tujuan pembelajaran
                </p>
                <ul className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
                  {module.objectives.map((objective) => (
                    <li
                      key={objective}
                      className="flex items-start gap-2 text-[11.5px] leading-relaxed text-slate-400"
                    >
                      <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-emerald-400/75" />
                      {objective}
                    </li>
                  ))}
                </ul>
              </div>

              <article className="prose-cyber max-w-none">
                <Content />
              </article>

              <PracticeCard checkpoint={PRACTICAL_CHECKPOINTS[module.slug]} />
              <ReferenceList references={MODULE_REFERENCES[module.slug] ?? []} />
            </div>

            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-400/15 bg-amber-400/[0.025] px-4 py-3">
              <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300/80" />
              <p className="text-[10.5px] leading-relaxed text-slate-500">
                Materi ini berorientasi defensif. Terapkan teknik hanya pada lab
                lokal milik sendiri atau sistem dengan izin tertulis yang jelas.
              </p>
            </div>

            <ModuleQuiz
              moduleId={module.slug}
              questions={module.quiz}
              nextModule={
                next
                  ? { href: `/modules/${next.slug}`, title: next.title }
                  : null
              }
            />

            <nav
              className="mt-6 grid gap-3 sm:grid-cols-2"
              aria-label="Navigasi antar modul"
            >
              {previous ? (
                <Link
                  href={`/modules/${previous.slug}`}
                  className="group flex items-center gap-3 rounded-xl border border-white/[0.08] bg-ink-900/45 p-4 transition hover:border-white/[0.16] hover:bg-ink-900/70"
                >
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/[0.08] text-slate-500 transition group-hover:border-emerald-400/25 group-hover:text-emerald-300">
                    <ArrowLeft className="h-3.5 w-3.5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[8.5px] uppercase tracking-wider text-slate-600">
                      Sebelumnya · Modul {padNumber(previous.order)}
                    </span>
                    <span className="mt-1 line-clamp-2 block text-[12px] font-medium leading-snug text-slate-300 transition group-hover:text-white">
                      {previous.title}
                    </span>
                  </span>
                </Link>
              ) : (
                <div />
              )}

              {next ? (
                <Link
                  href={`/modules/${next.slug}`}
                  className="group flex items-center justify-end gap-3 rounded-xl border border-white/[0.08] bg-ink-900/45 p-4 text-right transition hover:border-emerald-400/25 hover:bg-emerald-400/[0.03] sm:col-start-2"
                >
                  <span className="min-w-0">
                    <span className="block font-mono text-[8.5px] uppercase tracking-wider text-slate-600">
                      Berikutnya · Modul {padNumber(next.order)}
                    </span>
                    <span className="mt-1 line-clamp-2 block text-[12px] font-medium leading-snug text-slate-300 transition group-hover:text-white">
                      {next.title}
                    </span>
                  </span>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/[0.08] text-slate-500 transition group-hover:border-emerald-400/30 group-hover:bg-emerald-400/[0.07] group-hover:text-emerald-300">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ) : null}
            </nav>

            <div className="mt-4 flex justify-center">
              <Link
                href="/modules"
                className="inline-flex items-center gap-1.5 font-mono text-[10px] text-slate-500 transition hover:text-emerald-300"
              >
                Kembali ke seluruh modul
                <ArrowUpRight className="h-3 w-3" />
              </Link>
            </div>
          </div>

          <aside className="lg:self-start">
            <div className="lg:sticky lg:top-24">
              <ModuleSidebar
                currentSlug={module.slug}
                level={module.level}
                modules={levelModules}
                quizCount={module.quiz.length}
                duration={module.duration}
              />
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}

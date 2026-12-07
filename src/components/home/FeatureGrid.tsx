import {
  Boxes,
  CheckCircle2,
  GitCompareArrows,
  ListChecks,
  Terminal,
  TrendingUp,
} from "lucide-react";
import { ProgressRing } from "@/components/ui/ProgressRing";
import { SectionHeading } from "@/components/ui/SectionHeading";

function FeatureCard({
  icon: Icon,
  title,
  description,
  children,
  className,
  tint = "emerald",
}: {
  icon: typeof Terminal;
  title: string;
  description: string;
  children?: React.ReactNode;
  className?: string;
  tint?: "emerald" | "amber" | "sky" | "rose";
}) {
  const tintClasses = {
    emerald: "border-emerald-400/20 bg-emerald-400/[0.07] text-emerald-300",
    amber: "border-amber-400/20 bg-amber-400/[0.07] text-amber-300",
    sky: "border-sky-400/20 bg-sky-400/[0.07] text-sky-300",
    rose: "border-rose-400/20 bg-rose-400/[0.07] text-rose-300",
  };

  return (
    <article
      className={`group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-900/55 p-6 transition duration-300 hover:border-white/[0.16] hover:bg-ink-900/80 ${className ?? ""}`}
    >
      <div className="flex items-start gap-4">
        <span
          className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg border ${tintClasses[tint]}`}
        >
          <Icon className="h-4 w-4" />
        </span>
        <div>
          <h3 className="font-display text-[16px] font-semibold tracking-tight text-white">
            {title}
          </h3>
          <p className="mt-2 text-[12px] leading-relaxed text-slate-500">
            {description}
          </p>
        </div>
      </div>
      {children}
    </article>
  );
}

export function FeatureGrid() {
  return (
    <section className="py-20 sm:py-24">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Dibangun untuk praktik"
          title={
            <>
              Bukan sekadar membaca.
              <br className="hidden sm:block" /> Kamu akan menjalankan,
              membandingkan, dan membuktikan.
            </>
          }
          description="Setiap modul menggabungkan konsep fundamental, simulasi aman, analisis kode, dan evaluasi yang membuat pemahamanmu terukur."
        />

        <div className="grid gap-4 lg:grid-cols-3">
          <FeatureCard
            icon={Terminal}
            title="Lab interaktif di peramban"
            description="Ubah input, jalankan kueri, dan lihat sendiri bagaimana mode rentan dan aman berperilaku berbeda — tanpa server, tanpa data nyata."
            className="lg:col-span-2"
          >
            <div className="mt-6 rounded-xl border border-white/[0.08] bg-black/30 p-3.5 font-mono text-[10px] leading-relaxed">
              <div className="mb-2.5 flex items-center gap-2 text-[9px] uppercase tracking-wider text-slate-600">
                <span className="flex gap-1" aria-hidden="true">
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-700" />
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-700" />
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-700" />
                </span>
                query preview
              </div>
              <div className="rounded-lg border border-rose-400/15 bg-rose-400/[0.04] px-3 py-2">
                <span className="text-[8.5px] font-semibold uppercase tracking-wider text-rose-300">
                  vulnerable
                </span>
                <p className="mt-1 truncate text-slate-500">
                  WHERE username = &apos;
                  <span className="text-amber-200/90">
                    &apos; OR &apos;1&apos;=&apos;1&apos; --
                  </span>
                  &apos;
                </p>
              </div>
              <div className="mt-2 rounded-lg border border-emerald-400/15 bg-emerald-400/[0.03] px-3 py-2">
                <span className="text-[8.5px] font-semibold uppercase tracking-wider text-emerald-300">
                  patched
                </span>
                <p className="mt-1 truncate text-slate-500">
                  WHERE username ={" "}
                  <span className="rounded bg-sky-400/10 px-1 text-sky-300">?</span>{" "}
                  AND password ={" "}
                  <span className="rounded bg-sky-400/10 px-1 text-sky-300">?</span>
                </p>
              </div>
            </div>
          </FeatureCard>

          <FeatureCard
            icon={GitCompareArrows}
            title="Kode rentan vs aman"
            description="Perbedaan yang bisa dibaca berdampingan, lengkap dengan alasan mengapa perbaikannya bekerja."
            tint="rose"
          >
            <div className="mt-6 overflow-hidden rounded-xl border border-white/[0.08] bg-black/30">
              <div className="flex items-center justify-between border-b border-white/[0.06] px-3 py-2 font-mono text-[8.5px] uppercase tracking-wider">
                <span className="text-rose-300">sebelum</span>
                <span className="text-emerald-300">sesudah</span>
              </div>
              <div className="grid grid-cols-2 divide-x divide-white/[0.06] font-mono text-[9px] leading-6">
                <div className="bg-rose-400/[0.025] px-3 py-2 text-rose-200/70">
                  <p className="text-slate-600">1</p>
                  <p>query = f&quot;...&quot;</p>
                  <p className="text-slate-600">2</p>
                  <p>cur.execute(query)</p>
                </div>
                <div className="bg-emerald-400/[0.02] px-3 py-2 text-emerald-200/70">
                  <p className="text-slate-600">1</p>
                  <p>query = &quot;... ?&quot;</p>
                  <p className="text-slate-600">2</p>
                  <p>cur.execute(query, args)</p>
                </div>
              </div>
            </div>
          </FeatureCard>

          <FeatureCard
            icon={ListChecks}
            title="Kuis dengan pembahasan"
            description="Empat pertanyaan per modul, pembahasan tiap jawaban, dan syarat lulus yang jelas."
            tint="amber"
          >
            <div className="mt-6 space-y-1.5">
              {[
                { label: "Parameterized query", active: true },
                { label: "Escaping manual", active: false },
                { label: "Menghapus input", active: false },
              ].map((option) => (
                <div
                  key={option.label}
                  className={`flex items-center gap-2 rounded-md border px-2.5 py-1.5 text-[10px] ${
                    option.active
                      ? "border-emerald-400/25 bg-emerald-400/[0.05] text-emerald-100/80"
                      : "border-white/[0.06] bg-white/[0.015] text-slate-600"
                  }`}
                >
                  <span
                    className={`grid h-3 w-3 place-items-center rounded-full border ${
                      option.active ? "border-emerald-400" : "border-slate-700"
                    }`}
                  >
                    {option.active ? (
                      <span className="h-1 w-1 rounded-full bg-emerald-400" />
                    ) : null}
                  </span>
                  {option.label}
                  {option.active ? (
                    <CheckCircle2 className="ml-auto h-3 w-3 text-emerald-400" />
                  ) : null}
                </div>
              ))}
            </div>
          </FeatureCard>

          <FeatureCard
            icon={TrendingUp}
            title="Progres yang benar-benar tercatat"
            description="Modul yang lulus tersimpan di browser. Lihat persentase, level, dan rekomendasi langkah berikutnya."
            tint="sky"
          >
            <div className="mt-6 flex items-center gap-4">
              <ProgressRing value={67} size={64} strokeWidth={5}>
                <span className="font-display text-[13px] font-semibold text-white">
                  67%
                </span>
              </ProgressRing>
              <div className="flex-1 space-y-2">
                {[
                  { name: "Pemula", width: "100%", tone: "bg-emerald-400" },
                  { name: "Menengah", width: "50%", tone: "bg-amber-400" },
                  { name: "Mahir", width: "0%", tone: "bg-rose-400" },
                ].map((level) => (
                  <div key={level.name}>
                    <div className="flex items-center justify-between text-[8.5px] text-slate-600">
                      <span>{level.name}</span>
                    </div>
                    <div className="mt-1 h-1 overflow-hidden rounded-full bg-white/[0.05]">
                      <div
                        className={`h-full rounded-full ${level.tone}`}
                        style={{ width: level.width }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FeatureCard>

          <FeatureCard
            icon={Boxes}
            title="Lab Docker terisolasi"
            description="Praktik SQL injection pada container lokal yang hanya mendengarkan 127.0.0.1, dengan pembatasan runtime."
            tint="amber"
          >
            <div className="mt-6 rounded-xl border border-white/[0.08] bg-black/30 px-3 py-2.5 font-mono text-[9.5px] leading-[1.8]">
              <p className="text-slate-500">
                <span className="text-emerald-500">$</span> docker compose up -d
              </p>
              <p className="text-emerald-300/70">✔ sqli-lab running</p>
              <p className="text-slate-600">ports: 127.0.0.1:5000</p>
              <p className="text-slate-600">cap_drop: ALL</p>
            </div>
          </FeatureCard>
        </div>
      </div>
    </section>
  );
}

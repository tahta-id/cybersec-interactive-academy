import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-12 flex flex-col gap-7 sm:mb-14",
        action ? "lg:flex-row lg:items-end lg:justify-between" : null,
        align === "center" && "items-center text-center",
        className,
      )}
    >
      <div className={cn("max-w-3xl", align === "center" && "mx-auto")}>
        <p className="eyebrow">
          <span className="h-px w-5 bg-emerald-400/60" aria-hidden="true" />
          {eyebrow}
        </p>
        <h2 className="mt-4 font-display text-[2rem] font-semibold leading-[1.12] tracking-[-0.03em] text-white sm:text-4xl lg:text-[2.7rem]">
          {title}
        </h2>
        {description ? (
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-slate-400 sm:text-base">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

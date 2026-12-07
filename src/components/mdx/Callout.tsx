import {
  AlertTriangle,
  CheckCircle2,
  Info,
  Lightbulb,
  ShieldAlert,
} from "lucide-react";
import { cn } from "@/lib/utils";

type CalloutType = "info" | "warning" | "danger" | "success" | "tip";

const VARIANTS: Record<
  CalloutType,
  {
    box: string;
    iconBox: string;
    icon: typeof Info;
    title: string;
  }
> = {
  info: {
    box: "border-sky-400/20 bg-sky-400/[0.045]",
    iconBox: "border-sky-400/25 bg-sky-400/10 text-sky-300",
    icon: Info,
    title: "text-sky-200",
  },
  warning: {
    box: "border-amber-400/20 bg-amber-400/[0.045]",
    iconBox: "border-amber-400/25 bg-amber-400/10 text-amber-300",
    icon: AlertTriangle,
    title: "text-amber-200",
  },
  danger: {
    box: "border-rose-400/20 bg-rose-400/[0.045]",
    iconBox: "border-rose-400/25 bg-rose-400/10 text-rose-300",
    icon: ShieldAlert,
    title: "text-rose-200",
  },
  success: {
    box: "border-emerald-400/20 bg-emerald-400/[0.045]",
    iconBox: "border-emerald-400/25 bg-emerald-400/10 text-emerald-300",
    icon: CheckCircle2,
    title: "text-emerald-200",
  },
  tip: {
    box: "border-teal-400/20 bg-teal-400/[0.045]",
    iconBox: "border-teal-400/25 bg-teal-400/10 text-teal-300",
    icon: Lightbulb,
    title: "text-teal-200",
  },
};

export function Callout({
  type = "info",
  title,
  children,
}: {
  type?: CalloutType;
  title?: string;
  children: React.ReactNode;
}) {
  const variant = VARIANTS[type];
  const Icon = variant.icon;

  return (
    <aside
      className={cn(
        "my-6 rounded-xl border px-4 py-4 sm:px-5",
        variant.box,
      )}
    >
      <div className="flex items-start gap-3.5">
        <span
          className={cn(
            "mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg border",
            variant.iconBox,
          )}
        >
          <Icon className="h-3.5 w-3.5" />
        </span>
        <div className="min-w-0 flex-1 text-sm leading-relaxed text-slate-300 [&_p:first-child]:mt-0 [&_p:last-child]:mb-0 [&_p]:my-1.5">
          {title ? (
            <p className={cn("mb-1 font-semibold", variant.title)}>{title}</p>
          ) : null}
          {children}
        </div>
      </div>
    </aside>
  );
}

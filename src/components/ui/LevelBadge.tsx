import { LEVEL_ACCENTS, getLevelInfo, type LevelName } from "@/lib/modules";
import { cn } from "@/lib/utils";

export function LevelBadge({
  level,
  className,
}: {
  level: LevelName;
  className?: string;
}) {
  const info = getLevelInfo(level);
  const accent = LEVEL_ACCENTS[info.accent];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em]",
        accent.bg,
        accent.border,
        accent.text,
        className,
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", accent.dot)} />
      {level}
    </span>
  );
}

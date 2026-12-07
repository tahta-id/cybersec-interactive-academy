"use client";

import { useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";

export function CommandBlock({
  title = "terminal",
  code,
  className,
}: {
  title?: string;
  code: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  const lines = code.replace(/\n$/, "").split("\n");
  const hasCommands = lines.some((line) => line.startsWith("$ "));

  const copyValue = hasCommands
    ? lines
        .filter((line) => line.startsWith("$ "))
        .map((line) => line.slice(2))
        .join("\n")
    : code;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(copyValue);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard dapat diblokir oleh browser; pengguna tetap bisa menyalin manual.
    }
  }

  return (
    <div
      className={cn(
        "my-6 overflow-hidden rounded-xl border border-white/10 bg-[#050a12] shadow-[0_18px_40px_-30px_rgba(0,0,0,0.9)]",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] bg-white/[0.018] px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-rose-400/70" />
            <span className="h-2 w-2 rounded-full bg-amber-400/70" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
          </span>
          <span className="flex min-w-0 items-center gap-1.5 font-mono text-[10.5px] text-slate-500">
            <Terminal className="h-3 w-3 shrink-0" />
            <span className="truncate">{title}</span>
          </span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-white/10 px-2 py-1 font-mono text-[10px] text-slate-400 transition hover:border-emerald-400/30 hover:text-emerald-300"
          aria-label="Salin perintah"
        >
          {copied ? (
            <Check className="h-3 w-3 text-emerald-400" />
          ) : (
            <Copy className="h-3 w-3" />
          )}
          {copied ? "Tersalin" : "Salin"}
        </button>
      </div>
      <pre
        className="overflow-x-auto px-4 py-3.5 font-mono text-[12px] leading-[1.9]"
        tabIndex={0}
        aria-label={`Blok perintah: ${title}`}
      >
        <code>
          {lines.map((line, index) => {
            const isCommand = line.startsWith("$ ");
            const content = isCommand ? line.slice(2) : line;
            const isComment = content.trimStart().startsWith("#");

            return (
              <span key={index} className="flex min-w-max gap-3">
                {isCommand ? (
                  <span className="select-none text-emerald-500">$</span>
                ) : (
                  <span className="w-2.5 shrink-0" aria-hidden="true" />
                )}
                <span
                  className={cn(
                    isComment
                      ? "text-slate-500/90 italic"
                      : isCommand || !hasCommands
                        ? "text-slate-200"
                        : "text-slate-400",
                  )}
                >
                  {content || "\u00A0"}
                </span>
              </span>
            );
          })}
        </code>
      </pre>
    </div>
  );
}

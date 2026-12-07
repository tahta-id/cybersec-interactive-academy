"use client";

import { useState, type ReactNode } from "react";
import {
  ArrowRight,
  Check,
  Copy,
  GitCompareArrows,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface CodePaneData {
  filename: string;
  language: string;
  code: string;
}

interface CodeDiffViewerProps {
  title?: string;
  vulnerable: CodePaneData;
  secure: CodePaneData;
}

const KEYWORDS: Record<string, string[]> = {
  python: [
    "def", "return", "import", "from", "if", "elif", "else", "try", "except",
    "finally", "with", "as", "and", "or", "not", "in", "is", "true", "false",
    "none", "class", "for", "while", "lambda", "raise", "pass", "yield",
    "global", "assert", "break", "continue", "async", "await",
  ],
  javascript: [
    "const", "let", "var", "function", "return", "if", "else", "for", "while",
    "new", "import", "export", "from", "async", "await", "try", "catch",
    "finally", "throw", "typeof", "instanceof", "true", "false", "null",
    "undefined", "class", "extends", "super", "this", "default",
  ],
  typescript: [
    "const", "let", "var", "function", "return", "if", "else", "for", "while",
    "new", "import", "export", "from", "async", "await", "try", "catch",
    "finally", "throw", "typeof", "instanceof", "true", "false", "null",
    "undefined", "class", "extends", "super", "this", "interface", "type",
    "string", "number", "boolean",
  ],
  sql: [
    "select", "from", "where", "and", "or", "insert", "into", "values",
    "update", "set", "delete", "drop", "create", "table", "join", "on",
    "limit", "order", "by", "group", "having", "as", "union", "distinct",
    "not", "null", "like", "is", "in", "exists", "case", "when", "then",
    "end", "alter", "grant", "revoke",
  ],
  bash: [
    "sudo", "docker", "curl", "chmod", "chown", "ssh", "scp", "ufw", "nmap",
    "tcpdump", "systemctl", "cat", "echo", "grep", "find", "awk", "sed",
    "python", "python3", "pip", "npm", "node", "git", "export", "source",
    "cd", "ls", "openssl", "compose", "up", "down",
  ],
  yaml: ["true", "false", "null", "and", "or", "not"],
  dockerfile: [
    "from", "run", "user", "workdir", "copy", "add", "env", "expose", "cmd",
    "entrypoint", "arg", "as", "volume", "healthcheck",
  ],
};

const TOKEN_PATTERN =
  /("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\/\/.*$|#.*$|--.*$|\b\d+\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;

function tokenClass(token: string, language: string): string | null {
  const lang = language.toLowerCase();
  const keywords = KEYWORDS[lang] ?? [];
  const lower = token.toLowerCase();

  if (/^["'`]/.test(token)) return "text-amber-300/90";
  if (/^(\/\/|#|--)/.test(token)) return "text-slate-500 italic";
  if (/^\d+$/.test(token)) return "text-sky-300/80";
  if (keywords.includes(lower)) return "text-rose-300/90";
  return null;
}

function highlightLine(line: string, language: string): ReactNode {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let key = 0;

  for (const match of line.matchAll(TOKEN_PATTERN)) {
    const token = match[0];
    const index = match.index ?? 0;

    if (index > lastIndex) {
      nodes.push(line.slice(lastIndex, index));
    }

    const className = tokenClass(token, language);
    nodes.push(
      className ? (
        <span key={`token-${key++}`} className={className}>
          {token}
        </span>
      ) : (
        token
      ),
    );
    lastIndex = index + token.length;
  }

  if (lastIndex < line.length) {
    nodes.push(line.slice(lastIndex));
  }

  return nodes.length > 0 ? nodes : "\u00A0";
}

function CodePane({
  data,
  kind,
}: {
  data: CodePaneData;
  kind: "vulnerable" | "secure";
}) {
  const [copied, setCopied] = useState(false);
  const isVulnerable = kind === "vulnerable";
  const lines = data.code.replace(/\n$/, "").split("\n");

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(data.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Abaikan jika clipboard diblokir.
    }
  }

  return (
    <section
      className={cn(
        "min-w-0",
        isVulnerable
          ? "bg-rose-500/[0.018]"
          : "border-t border-white/[0.07] bg-emerald-500/[0.015] md:border-l md:border-t-0",
      )}
      aria-label={`${isVulnerable ? "Kode rentan" : "Kode aman"} ${data.filename}`}
    >
      <div className="flex items-center justify-between gap-3 border-b border-white/[0.06] px-3.5 py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <span
            className={cn(
              "h-1.5 w-1.5 shrink-0 rounded-full",
              isVulnerable ? "bg-rose-400" : "bg-emerald-400",
            )}
          />
          <span className="truncate font-mono text-[10.5px] text-slate-400">
            {data.filename}
          </span>
          <span
            className={cn(
              "inline-flex shrink-0 items-center gap-1 rounded border px-1.5 py-0.5 font-mono text-[8.5px] font-semibold uppercase tracking-[0.12em]",
              isVulnerable
                ? "border-rose-400/20 bg-rose-400/[0.07] text-rose-300"
                : "border-emerald-400/20 bg-emerald-400/[0.07] text-emerald-300",
            )}
          >
            {isVulnerable ? (
              <ShieldAlert className="h-2.5 w-2.5" />
            ) : (
              <ShieldCheck className="h-2.5 w-2.5" />
            )}
            {isVulnerable ? "Rentan" : "Aman"}
          </span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="shrink-0 rounded-md p-1 text-slate-500 transition hover:bg-white/[0.05] hover:text-emerald-300"
          aria-label={`Salin kode ${data.filename}`}
          title="Salin kode"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-emerald-400" />
          ) : (
            <Copy className="h-3.5 w-3.5" />
          )}
        </button>
      </div>
      <div className="overflow-x-auto">
        <pre
          className="px-0 py-3 font-mono text-[11.5px] leading-[1.85]"
          tabIndex={0}
          role="region"
          aria-label={`Kode ${data.filename}`}
        >
          <code>
            {lines.map((line, index) => (
              <span key={index} className="flex min-w-max pr-4">
                <span
                  className="w-9 shrink-0 select-none pr-3 text-right text-[9.5px] text-slate-600"
                  aria-hidden="true"
                >
                  {index + 1}
                </span>
                <span className="whitespace-pre text-slate-300">
                  {highlightLine(line, data.language)}
                </span>
              </span>
            ))}
          </code>
        </pre>
      </div>
    </section>
  );
}

export function CodeDiffViewer({
  title = "Perbandingan implementasi",
  vulnerable,
  secure,
}: CodeDiffViewerProps) {
  return (
    <div className="my-8 overflow-hidden rounded-2xl border border-white/[0.09] bg-ink-900/60">
      <div className="flex flex-col gap-3 border-b border-white/[0.07] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <span className="grid h-7 w-7 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-400">
            <GitCompareArrows className="h-3.5 w-3.5" />
          </span>
          <div>
            <p className="text-[12.5px] font-medium text-slate-200">{title}</p>
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-slate-500">
              vulnerable code vs patched code
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-wider">
          <span className="rounded-full border border-rose-400/20 bg-rose-400/[0.07] px-2 py-1 text-rose-300">
            Rentan
          </span>
          <ArrowRight className="h-3 w-3 text-slate-600" />
          <span className="rounded-full border border-emerald-400/20 bg-emerald-400/[0.07] px-2 py-1 text-emerald-300">
            Ditambal
          </span>
        </div>
      </div>
      <div className="grid md:grid-cols-2">
        <CodePane data={vulnerable} kind="vulnerable" />
        <CodePane data={secure} kind="secure" />
      </div>
    </div>
  );
}

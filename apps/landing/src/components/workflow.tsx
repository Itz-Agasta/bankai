import {
  ArrowDown,
  ArrowRight,
  Braces,
  Camera,
  Check,
  FileText,
  GitBranch,
  Terminal,
  TriangleAlert,
} from "lucide-react";
import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { EvidenceScan } from "@/components/evidence-scan";
import { cn } from "@/lib/utils";

const stages = [
  { icon: Camera, name: "Capture", detail: "GEN-1 at PAD-A" },
  { icon: GitBranch, name: "Verify", detail: "E-201 rev C → PAD-B" },
  { icon: TriangleAlert, name: "Review", detail: "Installation blocked" },
] as const;

const codeTokens =
  /(?<command>^curl\b)|(?<warning>"(?:flagged|blocked|location|revision)"(?!\s*:))|(?<key>"[^"\n]+"(?=\s*:))|(?<flag>-\w+(?=\s)|[\w_]+\.csv\b)|(?<reference>https?:\/\/[^\s]+|E-\d+(?:\s+rev\s+[A-Z])?|(?:GEN|PAD)-[\w-]+)|(?<value>'[^'\n]*'|"[^"\n]*")/gm;

const tokenColors = {
  command: "text-primary",
  warning: "text-amber-300",
  key: "text-sky-300",
  flag: "text-violet-300",
  reference: "text-sky-300",
  value: "text-emerald-200",
};

function colorCode(code: string) {
  const output: ReactNode[] = [];
  let offset = 0;

  for (const match of code.matchAll(codeTokens)) {
    const token = (Object.keys(tokenColors) as (keyof typeof tokenColors)[]).find(
      (name) => match.groups?.[name] !== undefined,
    );
    if (!token) continue;
    output.push(code.slice(offset, match.index));
    output.push(
      <span key={match.index} className={tokenColors[token]}>
        {match[0]}
      </span>,
    );
    offset = match.index + match[0].length;
  }

  output.push(code.slice(offset));
  return output;
}

export function CodePanel({
  file,
  code,
  result,
  className,
}: {
  file: string;
  code: string;
  result?: string;
  className?: string;
}) {
  return (
    <div className={cn("min-w-0 border border-border bg-panel", className)}>
      <div className="flex items-center gap-2 border-b border-border px-4 py-3 font-mono text-xs text-muted-foreground">
        <Terminal aria-hidden="true" className="size-4 text-primary" />
        {file}
      </div>
      <pre className="whitespace-pre-wrap break-words px-4 py-5 font-mono text-xs leading-relaxed text-foreground sm:text-sm">
        <code>{colorCode(code)}</code>
      </pre>
      {result && (
        <p className="border-t border-border px-4 py-3 font-mono text-xs text-amber-300">
          {result}
        </p>
      )}
    </div>
  );
}

export function HeroWorkflow({ ready }: { ready: boolean }) {
  return (
    <figure
      data-demo="evidence"
      className="mt-[clamp(6rem,10vw,8rem)] overflow-hidden border border-border bg-panel"
    >
      <figcaption className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4 font-mono text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-2">
          <Terminal aria-hidden="true" className="size-4 text-primary" /> Bankai / Project Alpha
        </span>
        <span>Scenario s018</span>
      </figcaption>
      <div className="grid gap-px bg-border min-[810px]:grid-cols-[0.8fr_1.2fr]">
        <div className="min-w-0 bg-panel p-4 sm:p-6">
          <div className="relative">
            <img
              src="/bankai/gen1-nameplate.jpg"
              alt="Project Alpha sample nameplate for the GEN-1 generator"
              fetchPriority="high"
              className="aspect-[5/3] w-full border border-border object-cover"
            />
            <EvidenceScan ready={ready} />
          </div>
          <p className="mt-3 flex justify-between gap-2 font-mono text-xs text-muted-foreground">
            <span>GEN-1 · nameplate</span>
            <span>Observed: PAD-A</span>
          </p>
        </div>
        <div className="min-w-0 bg-panel p-4 sm:p-6">
          <ul className="space-y-3 font-mono text-xs sm:text-sm">
            <li className="flex gap-2 text-foreground">
              <Braces aria-hidden="true" className="size-4 shrink-0 text-primary" />{" "}
              <span className="text-primary">verify_equipment</span>
            </li>
            <li className="flex gap-2">
              <Check aria-hidden="true" className="size-4 shrink-0 text-primary" /> Matched to GEN-1
            </li>
            <li className="flex gap-2">
              <FileText aria-hidden="true" className="size-4 shrink-0 text-sky-300" />{" "}
              <span>
                <span className="text-sky-300">E-201 rev C</span> places it on{" "}
                <span className="text-sky-300">PAD-B</span>
              </span>
            </li>
          </ul>
          <div className="mt-5 border border-amber-300/30 bg-amber-300/5 p-4">
            <p className="flex items-center gap-2 font-mono text-xs text-amber-300">
              <TriangleAlert aria-hidden="true" className="size-4 shrink-0" /> FLAGGED
            </p>
            <p className="mt-2 text-sm">Install readiness: blocked</p>
          </div>
        </div>
      </div>
      <ol className="grid gap-px border-t border-border bg-border min-[810px]:grid-cols-3">
        {stages.map(({ icon: Icon, name, detail }, index) => (
          <li key={name} className="flex items-center gap-3 bg-panel px-5 py-4">
            <Icon aria-hidden="true" className="size-4 shrink-0 text-primary" />
            <div className="flex-1 font-mono text-xs">
              <p>{name}</p>
              <p className="mt-1 text-muted-foreground">{detail}</p>
            </div>
            {index < stages.length - 1 && (
              <>
                <ArrowDown
                  aria-hidden="true"
                  className="size-4 text-muted-foreground min-[810px]:hidden"
                />
                <ArrowRight
                  aria-hidden="true"
                  className="hidden size-4 text-muted-foreground min-[810px]:block"
                />
              </>
            )}
          </li>
        ))}
      </ol>
    </figure>
  );
}

export function WorkflowLink() {
  return (
    <Link
      to="/"
      hash="how-it-works"
      className="inline-flex items-center gap-2 font-mono text-xs text-[#c4ccc7] hover:text-primary"
    >
      Follow the workflow <ArrowDown aria-hidden="true" className="size-4" />
    </Link>
  );
}

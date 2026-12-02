import type { Verdict } from "@bankai/schemas";
import { formatConf, statusView } from "@/lib/present";
import { cn } from "@/lib/utils";
import { StateIcon, toneText } from "./state-icon";

export function StatusLine({ verdict, extra }: { verdict: Verdict; extra?: string }) {
  const s = statusView(verdict);
  return (
    <div className="flex items-center gap-2 text-[13px]">
      {s.tone === "human" ? (
        <StateIcon tone="human" className="size-3.5" />
      ) : (
        <span
          aria-hidden="true"
          className={cn("size-2 rounded-[2px]", s.tone === "pass" ? "bg-pass" : "bg-flag")}
        />
      )}
      <span className={cn("font-medium", toneText(s.tone))}>{s.word}</span>
      {extra ? <span className="font-mono text-xs text-faint">{extra}</span> : null}
      <span className="ml-auto font-mono text-xs text-faint">{formatConf(verdict.confidence)}</span>
    </div>
  );
}

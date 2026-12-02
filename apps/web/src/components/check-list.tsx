import type { Citation, Verdict } from "@bankai/schemas";
import { checkView, readinessView, reasonText } from "@/lib/present";
import { cn } from "@/lib/utils";
import { CitationChip } from "./citation-chip";
import { StateIcon, toneText } from "./state-icon";

export function CheckList({
  verdict,
  onCite,
  active,
}: {
  verdict: Verdict;
  onCite: (c: Citation) => void;
  active?: string;
}) {
  const ready = readinessView(verdict.install_readiness);
  const rows = verdict.checks.filter((c) => c.name !== "schedule_impact" || c.result !== "unknown");
  return (
    <ul className="overflow-hidden rounded-panel border border-line bg-surface">
      {rows.map((c, i) => {
        const v = checkView(c);
        const cites = c.citations.filter((x) => x.kind !== "photo_region");
        return (
          <li
            key={c.name}
            style={{ animationDelay: `${i * 40}ms` }}
            className={cn(
              "resolve-in grid grid-cols-[16px_minmax(0,1fr)] gap-x-3 gap-y-1.5 border-t border-line px-4 py-3.5 first:border-t-0",
              v.tone === "flag" && "bg-raised",
            )}
          >
            <StateIcon tone={v.tone} className="mt-0.5" />
            <div className="flex min-w-0 flex-col gap-1.5">
              <div className="flex items-start justify-between gap-3">
                <span className={cn("text-sm", v.tone === "unknown" && "text-muted")}>
                  {v.label}
                </span>
                {v.note ? <span className="text-xs text-faint">{v.note}</span> : null}
              </div>
              {c.reason && v.tone !== "pass" ? (
                <p className="text-[13px] leading-normal text-muted">{reasonText(c.reason)}</p>
              ) : null}
              {c.range ? (
                <p className="font-mono text-xs text-muted">
                  {c.range.likely} days, range {c.range.low} to {c.range.high}
                </p>
              ) : null}
              {cites.length ? (
                <div className="flex flex-wrap gap-1.5">
                  {cites.map((x) => (
                    <CitationChip
                      key={`${x.kind}:${x.ref}`}
                      citation={x}
                      onOpen={onCite}
                      active={active === `${x.kind}:${x.ref}`}
                    />
                  ))}
                </div>
              ) : null}
            </div>
          </li>
        );
      })}
      <li
        style={{ animationDelay: `${rows.length * 40}ms` }}
        className="resolve-in grid grid-cols-[16px_minmax(0,1fr)] items-center gap-3 border-t border-line px-4 py-3.5"
      >
        <StateIcon tone={ready.tone} />
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm">Install readiness</span>
          <span className={cn("text-xs", toneText(ready.tone))}>{ready.text}</span>
        </div>
      </li>
    </ul>
  );
}

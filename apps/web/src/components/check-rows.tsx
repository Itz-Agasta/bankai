import type { Check, Verdict } from "@bankai/schemas";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { checkView, readinessView, reasonText } from "@/lib/present";
import { cn } from "@/lib/utils";
import { IconTile } from "./icon-tile";
import { toneText } from "./state-icon";

const ORDER = { fail: 0, unknown: 2, pass: 1 } as const;

export const sortedChecks = (v: Verdict) =>
  v.checks
    .filter((c) => c.name !== "schedule_impact" || c.result !== "unknown")
    .toSorted((a, b) => ORDER[a.result] - ORDER[b.result]);

const docs = (c: Check) => c.citations.filter((x) => x.kind !== "photo_region");

const row =
  "relative grid min-h-16 w-full grid-cols-[40px_minmax(0,1fr)_auto] items-center gap-3.5 px-4 py-3 text-left";
const divider =
  "[&+&]:before:absolute [&+&]:before:left-[70px] [&+&]:before:right-0 [&+&]:before:top-0 [&+&]:before:h-px [&+&]:before:bg-line";

export function CheckRows({
  verdict,
  onOpen,
  active,
  expanded,
  stagger = true,
}: {
  verdict: Verdict;
  onOpen: (c: Check) => void;
  active?: string;
  /** Desk: render this under the active row instead of opening a sheet. */
  expanded?: (c: Check) => ReactNode;
  /** Entrance stagger; off where rows change by keyboard (desk). */
  stagger?: boolean;
}) {
  const ready = readinessView(verdict.install_readiness);
  const checks = sortedChecks(verdict);
  return (
    <>
      <ul aria-label="Checks" className="overflow-hidden rounded-panel bg-surface">
        {checks.map((c, i) => {
          const v = checkView(c);
          const n = docs(c).length;
          return (
            <li
              key={c.name}
              className={cn("relative", stagger && "resolve-in", divider)}
              style={stagger ? { animationDelay: `${i * 40}ms` } : undefined}
            >
              <button
                type="button"
                onClick={() => onOpen(c)}
                aria-expanded={expanded ? active === c.name : undefined}
                aria-current={!expanded && active === c.name ? "true" : undefined}
                className={cn(row, "press active:bg-well", active === c.name && "bg-well")}
              >
                <IconTile tone={v.tone} />
                <span className="min-w-0">
                  <span
                    className={cn(
                      "block text-base leading-snug",
                      v.tone === "unknown" && "text-muted",
                    )}
                  >
                    {v.label}
                  </span>
                  <span className="mt-0.5 block truncate text-[13px] text-muted">
                    {v.tone === "unknown"
                      ? `Not judged: ${reasonText(c.reason).toLowerCase()}`
                      : reasonText(c.reason)}
                  </span>
                </span>
                <span className="flex items-center gap-1.5 text-[13px] text-faint">
                  {n ? <span className="font-mono">{n}</span> : null}
                  <ChevronRight
                    className={cn(
                      "size-3.5 transition-transform duration-200 ease-[var(--ease-out)]",
                      expanded && active === c.name && "rotate-90",
                    )}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </span>
              </button>
              {expanded && active === c.name ? (
                <div className="border-t border-line bg-canvas/40 px-4 pb-5 pt-4 sm:pl-[70px]">
                  {expanded(c)}
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>
      <div className={cn(row, "rounded-panel bg-surface")}>
        <IconTile tone={ready.tone} />
        <span className="min-w-0">
          <span className="block text-base leading-snug">Install readiness</span>
          <span className="mt-0.5 block text-[13px] text-muted">{ready.text}</span>
        </span>
        <span className={cn("text-[13px]", toneText(ready.tone))}>
          {verdict.install_readiness.status === "ready"
            ? "Ready"
            : verdict.install_readiness.status === "blocked"
              ? "Blocked"
              : "Unknown"}
        </span>
      </div>
    </>
  );
}

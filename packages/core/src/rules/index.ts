import type { Check } from "@bankai/schemas";
import { completeness } from "./completeness";
import { check, type RuleContext } from "./context";
import { identity } from "./identity";
import { location } from "./location";
import { revision } from "./revision";
import { scheduleImpact } from "./schedule-impact";
import { spec } from "./spec";
import { substitution } from "./substitution";

const DEPENDENT = [
  ["spec", spec],
  ["substitution", substitution],
  ["location", location],
  ["revision", revision],
  ["completeness", completeness],
] as const;

/** Identity gates the rest: no confirmed unit, nothing else can be judged. */
export function runRules(ctx: RuleContext): Check[] {
  const id = identity(ctx);
  if (id.result !== "pass")
    return [id, ...DEPENDENT.map(([name]) => check(name, "unknown", "no_identity"))];
  const checks = [id, ...DEPENDENT.map(([, rule]) => rule(ctx))];
  const impact = reSetImpact(ctx, checks);
  return impact ? [...checks, impact] : checks;
}

/** A unit in the wrong place has to be set again: its own set activity's duration is the delay. */
function reSetImpact(ctx: RuleContext, checks: Check[]): Check | null {
  const misplaced = checks.some(
    (c) => (c.name === "location" || c.name === "revision") && c.result === "fail",
  );
  const own = ctx.project.activities.filter((a) => a.tag !== null && a.tag === ctx.tag);
  const first = own.find((a) => !a.predecessors.some((p) => own.some((o) => o.id === p)));
  if (!misplaced || !first) return null;
  return scheduleImpact(ctx, {
    low: first.duration_low_days,
    likely: first.duration_days,
    high: first.duration_high_days,
    unit: "days",
  });
}

export type { RuleContext } from "./context";

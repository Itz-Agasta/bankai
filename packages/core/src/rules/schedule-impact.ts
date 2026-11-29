import type { Activity, Check, Range } from "@bankai/schemas";
import { cite } from "../cite";
import { BankaiFailure } from "../errors";
import { check, type RuleContext } from "./context";

type Durations = "low" | "likely" | "high";

const duration = (a: Activity, d: Durations) =>
  d === "low" ? a.duration_low_days : d === "high" ? a.duration_high_days : a.duration_days;

const invalid = (detail: string) =>
  new BankaiFailure("PROJECT_INVALID", "Schedule is not a valid network", detail);

/** Kahn's algorithm: activities in dependency order. */
function topoOrder(activities: Activity[]): Activity[] {
  const byId = new Map(activities.map((a) => [a.id, a]));
  if (byId.size !== activities.length) {
    const dupes = activities.filter((a, i) => activities.findIndex((b) => b.id === a.id) !== i);
    throw invalid(
      `schedule.json: duplicate activity id ${[...new Set(dupes.map((a) => a.id))].join(", ")}`,
    );
  }
  const indegree = new Map(activities.map((a) => [a.id, a.predecessors.length]));
  const successors = new Map<string, string[]>();
  for (const a of activities) {
    for (const p of a.predecessors) {
      if (!byId.has(p)) throw invalid(`schedule.json: ${a.id}: unknown predecessor ${p}`);
      successors.set(p, [...(successors.get(p) ?? []), a.id]);
    }
  }
  const ready = activities.filter((a) => a.predecessors.length === 0).map((a) => a.id);
  const order: Activity[] = [];
  while (ready.length) {
    const id = ready.shift()!;
    order.push(byId.get(id)!);
    for (const s of successors.get(id) ?? []) {
      indegree.set(s, indegree.get(s)! - 1);
      if (indegree.get(s) === 0) ready.push(s);
    }
  }
  if (order.length !== activities.length) {
    const stuck = activities.filter((a) => !order.includes(a)).map((a) => a.id);
    throw invalid(`schedule.json: dependency cycle among ${stuck.join(", ")}`);
  }
  return order;
}

/** Delays already recorded on the schedule, by activity id. */
export function delaysOf(activities: Activity[]): Map<string, number> {
  return new Map(activities.filter((a) => a.delay_days).map((a) => [a.id, a.delay_days!]));
}

/** Earliest start and finish in days from project start. `delays` pushes an activity's start back. */
export function forwardPass(
  activities: Activity[],
  durations: Durations = "likely",
  delays: ReadonlyMap<string, number> = new Map(),
): Map<string, { es: number; ef: number }> {
  const out = new Map<string, { es: number; ef: number }>();
  for (const a of topoOrder(activities)) {
    const es = Math.max(0, ...a.predecessors.map((p) => out.get(p)!.ef)) + (delays.get(a.id) ?? 0);
    out.set(a.id, { es, ef: es + duration(a, durations) });
  }
  return out;
}

/** Activities reachable from the starting set through successor links, starting set included. */
function downstream(activities: Activity[], start: Set<string>): Set<string> {
  const reached = new Set(start);
  let grew = true;
  while (grew) {
    grew = false;
    for (const a of activities) {
      if (!reached.has(a.id) && a.predecessors.some((p) => reached.has(p))) {
        reached.add(a.id);
        grew = true;
      }
    }
  }
  return reached;
}

/** How far a delay to this unit's activities pushes the last milestone, as a three-point range (D27). */
export function scheduleImpact(ctx: RuleContext, delay: Range): Check {
  const acts = ctx.project.activities;
  forwardPass(acts); // validates the network before any early return
  const own = acts.filter((a) => a.tag !== null && a.tag === ctx.tag);
  if (own.length === 0) return check("schedule_impact", "unknown", "no_activity_for_tag");
  return impactOf(acts, own, delay);
}

/** How far delaying `own` (their first activities) pushes the last milestone. */
export function impactOf(acts: Activity[], own: Activity[], delay: Range): Check {
  const recorded = delaysOf(acts);
  const points = [delay.low, delay.likely, delay.high];
  if (
    !points.every((d) => Number.isFinite(d) && d >= 0) ||
    delay.low > delay.likely ||
    delay.likely > delay.high
  ) {
    return check("schedule_impact", "unknown", "invalid_delay");
  }
  if (delay.high === 0)
    return check(
      "schedule_impact",
      "pass",
      "no_delay",
      own.map((a) => cite.activity(a.id)),
    );
  const ownIds = new Set(own.map((a) => a.id));
  const affected = downstream(acts, ownIds);
  const entries = own.filter((a) => !a.predecessors.some((p) => ownIds.has(p)));
  // Each end of the range against its own baseline, so the network's own spread is not blamed on this unit.
  const slip = (id: string, d: Durations, days: number) => {
    const delays = new Map(recorded);
    for (const a of entries) delays.set(a.id, (recorded.get(a.id) ?? 0) + days);
    const before = forwardPass(acts, d, recorded).get(id)!.ef;
    return Math.max(0, forwardPass(acts, d, delays).get(id)!.ef - before);
  };
  const rangeFor = (id: string): Range => ({
    low: slip(id, "low", delay.low),
    likely: slip(id, "likely", delay.likely),
    high: slip(id, "high", delay.high),
    unit: "days",
  });
  const fed = acts
    .filter((a) => a.milestone && affected.has(a.id))
    .map((m) => ({ m, range: rangeFor(m.id) }))
    .sort((x, y) => y.range.likely - x.range.likely || y.range.high - x.range.high);
  if (!fed.length && !acts.some((a) => a.milestone))
    return check("schedule_impact", "unknown", "no_milestone");
  const blocked = affected.size - own.length;
  if (!fed.length)
    return check(
      "schedule_impact",
      "pass",
      `${blocked} activities blocked; no milestone depends on them`,
      own.map((a) => cite.activity(a.id)),
    );
  const { m: milestone, range } = fed[0]!;
  const reason = `${blocked} activities blocked; ${milestone.name} slips ${range.likely} days (range ${range.low} to ${range.high})`;
  const citations = acts.filter((a) => affected.has(a.id)).map((a) => cite.activity(a.id));
  return {
    ...check(
      "schedule_impact",
      range.likely > 0 || range.high > 0 ? "fail" : "pass",
      reason,
      citations,
    ),
    range,
  };
}

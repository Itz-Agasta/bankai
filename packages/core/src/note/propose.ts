import type { Check, Citation, ProposedUpdate } from "@bankai/schemas";
import { cite } from "../cite";
import { normalizeLocation } from "../link/normalize";
import type { Project } from "../project/types";
import { location as locationRule } from "../rules/location";
import { revision as revisionRule } from "../rules/revision";
import { impactOf } from "../rules/schedule-impact";
import type { GroundedClaim } from "./ground";
import type { ClaimLink } from "./link";

type DraftUpdate = Omit<ProposedUpdate, "confidence">;

export interface ClaimOutcome {
  checks: Check[];
  update: DraftUpdate | null;
  /** Why a person must settle this claim; null when rules could. */
  needsHuman: "unknown_record" | "date_not_convertible" | "component_not_on_po" | null;
}

const none = (needsHuman: ClaimOutcome["needsHuman"], checks: Check[] = []): ClaimOutcome => ({
  checks,
  update: null,
  needsHuman,
});

/** Rules propose, never the model (D15). One proposal at most per claim. */
export function proposeForClaim(
  c: GroundedClaim,
  link: ClaimLink,
  p: Project,
  noteId: string,
  /** Stable per claim (from its content), so ids survive a re-run that reorders claims. */
  key: string,
): ClaimOutcome {
  if (link.unknown) return none("unknown_record");
  const draft = (
    target: Citation,
    field: string,
    old: string,
    next: string,
    checks: Check[] = [],
  ): ClaimOutcome => ({
    checks,
    needsHuman: null,
    update: {
      id: `upd_${noteId}_${key}`,
      target,
      field,
      old,
      new: next,
      evidence: [c.span, ...link.links],
      approval: "pending",
      approved_by: null,
      at: null,
    },
  });
  const po = c.tag ? p.poByTag.get(c.tag) : undefined;
  const quote = c.span.quote ?? c.text;

  switch (c.type) {
    case "status": {
      if (c.status_value === "delivered") {
        if (!po) return none("unknown_record");
        const where = c.location ? normalizeLocation(c.location) : null;
        // A place the project does not know cannot be written into the delivery record.
        if (where && !p.locations.has(where)) return none("unknown_record");
        return draft(
          cite.poLine(po),
          "delivery_status",
          "",
          `delivered${where ? ` to ${where}` : ""}`,
        );
      }
      const row = c.tag ? p.byTag.get(c.tag) : undefined;
      if (!row || !c.status_value) return none("unknown_record");
      // Without a place the drawings cannot confirm the install: keep the cited claim, propose nothing.
      if (c.location === null) return none(null);
      const where = normalizeLocation(c.location);
      const ctx = {
        project: p,
        tag: row.tag,
        observations: [],
        location: where,
        observedComponents: [],
      };
      const checks = [locationRule(ctx), revisionRule(ctx)];
      if (checks.some((k) => k.result === "fail")) return none(null, checks);
      if (checks.some((k) => k.result === "unknown")) return none("unknown_record", checks);
      return draft(
        cite.equipmentRow(row.tag),
        "install_status",
        "",
        `${c.status_value} at ${where}`,
        checks,
      );
    }
    case "date_change": {
      if (c.delay_days === null) return none("date_not_convertible");
      const a = link.activity ? p.activityById.get(link.activity) : undefined;
      if (!a) return none("unknown_record");
      const d = c.delay_days;
      const impact = impactOf(p.activities, [a], { low: d, likely: d, high: d, unit: "days" });
      const old = a.delay_days ?? 0;
      return draft(cite.activity(a.id), "delay_days", String(old), String(old + d), [impact]);
    }
    case "issue": {
      if (!po) return none("unknown_record");
      if (c.component !== null && !po.components.includes(c.component))
        return none("component_not_on_po");
      const what = [c.component, c.issue_kind ?? "issue"].filter(Boolean).join(" ");
      return draft(cite.poLine(po), "issues", "", what);
    }
    // The ledger gets the words actually spoken, never the model's paraphrase.
    case "decision":
      return draft(cite.decision(`new-${key}`), "text", "", quote);
    case "action_item":
      return draft(
        cite.action(`new-${key}`),
        "text",
        "",
        // Canonical owner id first: the spoken words may say "elec 02".
        `${c.owner_role ?? "unassigned"}: ${quote}`,
      );
  }
}

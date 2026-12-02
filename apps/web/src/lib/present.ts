import type { Check, CheckName, Citation, InstallReadiness, Verdict } from "@bankai/schemas";

export type Tone = "pass" | "flag" | "block" | "unknown" | "human";

const LABEL: Record<CheckName, string> = {
  identity: "Identity",
  spec: "Spec",
  substitution: "Substitution",
  location: "Location",
  revision: "Revision",
  completeness: "Completeness",
  schedule_impact: "Schedule impact",
};

export function checkView(c: Check): { tone: Tone; label: string; note: string | null } {
  const label = LABEL[c.name];
  if (c.result === "unknown") return { tone: "unknown", label, note: "not judged" };
  return { tone: c.result === "pass" ? "pass" : "flag", label, note: null };
}

export function statusView(v: Verdict): { tone: Tone; word: string } {
  if (v.status === "confirmed") return { tone: "pass", word: "Confirmed" };
  if (v.status === "flagged") return { tone: "flag", word: "Flagged" };
  return { tone: "human", word: "Needs a person" };
}

export function readinessView(r: InstallReadiness): { tone: Tone; text: string } {
  if (r.status === "ready") return { tone: "pass", text: "Ready to install" };
  if (r.status === "blocked")
    return {
      tone: "block",
      text: `Blocked on ${r.blockers.map((b) => LABEL[b].toLowerCase()).join(", ")}`,
    };
  return { tone: "unknown", text: "Not judged" };
}

const failing = (v: Verdict) => v.checks.filter((c) => c.result === "fail");

export function headline(v: Verdict): string {
  const tag = v.subject_tag;
  if (!tag)
    return v.candidates.length > 1 ? "Can't tell which unit this is" : "Can't identify this unit";
  const first = failing(v)[0];
  if (first) return `${LABEL[first.name]} doesn't match`;
  if (v.status === "confirmed") return "Everything checks out";
  return "Needs a closer look";
}

export function clock(seconds: number): string {
  const s = Math.floor(seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export function citeLabel(c: Citation): string {
  const after = (sep: string) => c.ref.slice(c.ref.indexOf(sep) + 1);
  switch (c.kind) {
    case "drawing": {
      const m = /^(.+)@rev(.+)$/.exec(c.ref);
      return m ? `${m[1]} rev ${m[2]}` : c.ref;
    }
    case "equipment_schedule_row":
      return `Schedule ${after("#")}`;
    case "photo_region":
      return "Photo region";
    case "audio_span": {
      const start = Number(c.ref.slice(c.ref.lastIndexOf("@") + 1).split("-")[0]);
      return Number.isFinite(start) ? clock(start) : c.ref;
    }
    case "action_item":
    case "decision": {
      const id = after("#");
      const noun = c.kind === "action_item" ? "action" : "decision";
      return id.startsWith("new-") ? `New ${noun}` : id;
    }
    default:
      return c.ref;
  }
}

export function spokenVerdict(v: Verdict): string {
  const { word } = statusView(v);
  if (v.status === "confirmed") return v.subject_tag ? `${word}. ${v.subject_tag}.` : `${word}.`;
  const parts = [`${word}.`];
  for (const c of failing(v)) parts.push(`${LABEL[c.name]}: ${reasonText(c.reason)}.`);
  if (v.retake_request)
    parts.push(`Retake the ${v.retake_request.region}: ${reasonText(v.retake_request.why)}.`);
  return parts.join(" ");
}

export const formatConf = (n: number) => `${Math.round(n * 100)}% sure`;

const REASON: Record<string, string> = {
  linked: "Tag matches the schedule",
  ratings_match: "Ratings match the order",
  matches_po: "Same model as ordered",
  approved_as_noted: "Approved as noted",
  at_designed_location: "Where the drawing puts it",
  current_revision: "Current drawing revision",
  no_superseded_match: "Not placed by an old revision",
  all_components_seen: "All parts in view",
  components_not_observed: "Parts out of frame",
  no_identity: "Unit not identified",
  no_link: "Not on this project",
  not_in_project: "Not on this project",
  no_po_line: "No order line found",
  no_model_read: "Model not readable",
  no_ratings_read: "Ratings not readable",
  no_location_given: "No location picked",
  location_not_in_project: "Location not on the drawings",
  no_designed_location: "No location on the drawings",
  no_components_on_po: "Order lists no parts",
  no_activity_for_tag: "No schedule activity",
  no_delay: "No delay",
  no_milestone: "No milestone affected",
  invalid_delay: "Delay not usable",
  uncited: "No citation found",
};

/** Server reasons are plain text for failures and short codes otherwise. */
export function reasonText(reason: string): string {
  const known = REASON[reason];
  if (known) return known;
  const s = /^[a-z_]+$/.test(reason) ? reason.replaceAll("_", " ") : reason;
  return s.charAt(0).toUpperCase() + s.slice(1);
}

const LEAD: Citation["kind"][] = [
  "drawing",
  "submittal",
  "po_line",
  "schedule_activity",
  "delivery_line",
  "decision",
  "action_item",
  "equipment_schedule_row",
  "audio_span",
];

/** Citations in reading order: the document behind the claim first, photos last. */
export function citationsInOrder(c: Check): Citation[] {
  const rank = (k: Citation["kind"]) => (k === "photo_region" ? 99 : LEAD.indexOf(k));
  return c.citations.toSorted((a, b) => rank(a.kind) - rank(b.kind));
}

/** The citation to open first for a check: the document behind the claim, never the photo. */
export function leadCitation(c: Check): Citation | null {
  for (const kind of LEAD) {
    const hit = c.citations.find((x) => x.kind === kind);
    if (hit) return hit;
  }
  return null;
}

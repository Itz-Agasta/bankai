import { describe, expect, test } from "bun:test";
import type { Claim, NoteResult } from "@bankai/schemas";
import { claimMatches } from "../src/eval/notes";

const claim = (text: string): Claim => ({
  id: "clm_n_1",
  type: "status",
  text,
  span: { kind: "audio_span", ref: "n.wav@0.0-2.0", quote: text },
  links: [],
  checks: [],
  confidence: 0.9,
});

const result = (c: Claim): NoteResult => ({
  id: "n",
  claims: [c],
  updates: [],
  status: "flagged",
  confidence: 0.9,
  models: [],
  cost_usd: 0,
  latency_ms: 0,
});

const matches = (value: string, text: string) => {
  const c = claim(text);
  return claimMatches({ type: "status", value }, c, result(c));
};

describe("claimMatches value", () => {
  test("a claim without an update matches on content words, not exact wording", () => {
    expect(matches("set at PAD-B", "GEN-2 is set on pad B")).toBe(true);
  });

  test("a negated claim does not satisfy a positive value", () => {
    expect(matches("set at PAD-C", "GEN-2 has not been set on pad C")).toBe(false);
  });

  test("a negated value matches the negated claim", () => {
    expect(matches("not set at PAD-C", "GEN-2 has not been set on pad C")).toBe(true);
  });

  test("a negator in another clause does not reject the match", () => {
    expect(matches("set at PAD-B", "GEN-2 is set on pad B, the fence is not up yet")).toBe(true);
  });

  test("a different status still misses", () => {
    expect(matches("set at PAD-B", "GEN-2 is installed on pad B")).toBe(false);
  });

  test("with an update, the update's value counts, not the claim's wording", () => {
    const c = { ...claim("controls cabinet for GEN-2 was not delivered"), type: "issue" as const };
    const r = result(c);
    r.updates = [
      {
        id: "upd_n_1",
        target: { kind: "po_line", ref: "PO-1#L1" },
        field: "issues",
        old: "",
        new: "controls cabinet missing",
        evidence: [],
        confidence: 0.9,
        approval: "pending",
        approved_by: null,
        at: null,
      },
    ];
    expect(claimMatches({ type: "issue", value: "controls cabinet missing" }, c, r)).toBe(true);
  });

  test("a delay matches the spoken days, not the activity's running total", () => {
    const c = { ...claim("load bank test slips three days"), type: "date_change" as const };
    const r = result(c);
    r.updates = [
      {
        id: "upd_n_1",
        target: { kind: "schedule_activity", ref: "A30" },
        field: "delay_days",
        old: "2",
        new: "5",
        evidence: [],
        confidence: 0.9,
        approval: "pending",
        approved_by: null,
        at: null,
      },
    ];
    expect(claimMatches({ type: "date_change", value: "3" }, c, r)).toBe(true);
  });
});

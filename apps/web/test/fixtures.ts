import type { Check, Verdict, VerifyResult } from "@bankai/schemas";

export function check(over: Partial<Check> & Pick<Check, "name">): Check {
  return { result: "pass", reason: "ok", citations: [], range: null, ...over };
}

export function verdict(over: Partial<Verdict> = {}): Verdict {
  return {
    id: "v_1",
    subject_tag: "GEN-3",
    status: "confirmed",
    install_readiness: { status: "ready", blockers: [] },
    checks: [check({ name: "identity", citations: [{ kind: "po_line", ref: "PO-1001#L3" }] })],
    confidence: 0.91,
    retake_request: null,
    candidates: [],
    models: ["gemini"],
    cost_usd: 0.01,
    latency_ms: 1200,
    ...over,
  };
}

export function verifyResult(over: Partial<Verdict> = {}): VerifyResult {
  return { verdict: verdict(over), proposed_updates: [] };
}

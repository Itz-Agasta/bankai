import type { EvalResult } from "./types";

const pct = (x: number | null) => (x === null ? "n/a" : `${(x * 100).toFixed(1)}%`);

/** EVAL_REPORT.md: only what the run measured (honest numbers rule). */
export function renderReport(r: EvalResult, meta: { set?: string; at?: string } = {}): string {
  const kinds = new Map<string, { n: number; ok: number }>();
  for (const c of r.cases) {
    const k = kinds.get(c.kind) ?? { n: 0, ok: 0 };
    k.n++;
    if (c.correct) k.ok++;
    kinds.set(c.kind, k);
  }
  const wrong = r.cases.filter((c) => !c.correct);
  const checks = (names: string[]) => names.join(", ") || "no failing checks";
  return [
    "# Bankai eval report",
    "",
    `Set: \`${meta.set ?? "?"}\` | ${r.cases.length} scenarios, ${r.fields.length} labelled fields | ${r.noCrop ? "full photo (no crop)" : "nameplate crop"} | ${meta.at ?? new Date().toISOString()}`,
    `Models: ${r.models.join(", ") || "none"}`,
    "",
    "Headline numbers: held-out (test) split only, all tiers pooled; the `real` rows under By tier show real photos alone. Fabrication counts every split.",
    "",
    "| Metric | Value |",
    "|---|---|",
    `| Verdict accuracy | ${pct(r.verdictAccuracy)} |`,
    `| Selective accuracy (answered cases) | ${pct(r.selectiveAccuracy)} |`,
    `| Coverage (not handed to a human) | ${pct(r.coverage)} |`,
    `| Field accuracy | ${pct(r.fieldAccuracy)} |`,
    `| Fabricated records | ${r.fabricated} |`,
    `| Cost, whole run | $${r.costUsd.toFixed(4)} |`,
    `| Mean latency per case | ${(r.meanLatencyMs / 1000).toFixed(1)} s |`,
    "",
    "## By tier",
    "",
    "| Split | Tier | Generator | Cases | Verdict | Selective | Coverage | Fields | Field accuracy |",
    "|---|---|---|---|---|---|---|---|---|",
    ...r.groups.map(
      (g) =>
        `| ${g.split} | ${g.tier} | ${g.generator ?? "-"} | ${g.cases} | ${pct(g.verdictAccuracy)} | ${pct(g.selectiveAccuracy)} | ${pct(g.coverage)} | ${g.fields} | ${pct(g.fieldAccuracy)} |`,
    ),
    "",
    "## By scenario kind",
    "",
    "| Kind | Correct |",
    "|---|---|",
    ...[...kinds.entries()].sort().map(([k, v]) => `| ${k} | ${v.ok}/${v.n} |`),
    "",
    ...(wrong.length
      ? [
          "## Wrong cases",
          "",
          "A case is right only when status, unit and the set of failing checks all match, plus the candidate list when the scenario gives one.",
          "",
          ...wrong.map(
            (c) =>
              `- \`${c.id}\`: expected ${c.expected.status} ${c.expected.subject_tag ?? "-"} (${checks(c.expected.failing_checks)}), got ${c.actual.status} ${c.actual.subject_tag ?? "-"} (${checks(
                c.actual.checks.filter((x) => x.result === "fail").map((x) => x.name),
              )})`,
          ),
          "",
        ]
      : []),
    ...notesSection(r),
  ].join("\n");
}

function notesSection(r: EvalResult): string[] {
  const n = r.notes;
  if (!n) return [];
  const wrong = n.cases.filter(
    (c) =>
      !c.statusCorrect ||
      c.matched < c.expected.claims.length ||
      c.matched < c.actual.claims.length,
  );
  return [
    "## Site notes",
    "",
    `${n.cases.length} notes | Models: ${n.models.join(", ") || "none"}`,
    "",
    "| Metric | Value |",
    "|---|---|",
    `| Status accuracy | ${pct(n.statusAccuracy)} |`,
    `| Claim precision | ${pct(n.claimPrecision)} |`,
    `| Claim recall | ${pct(n.claimRecall)} |`,
    `| Fabricated claims | ${n.fabricated} |`,
    `| Cost, notes | $${n.costUsd.toFixed(4)} |`,
    `| Mean latency per note | ${(n.meanLatencyMs / 1000).toFixed(1)} s |`,
    "",
    ...wrong.map(
      (c) =>
        `- \`${c.id}\`: expected ${c.expected.status} with ${c.expected.claims.length} claims, got ${c.actual.status}, ${c.matched} matched of ${c.actual.claims.length} returned`,
    ),
    ...(wrong.length ? [""] : []),
  ];
}

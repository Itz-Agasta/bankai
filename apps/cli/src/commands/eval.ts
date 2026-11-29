import {
  fakeModelsFor,
  fakeNoteModelsFor,
  liveModels,
  loadUserEnv,
  modelConfig,
  renderReport,
  runEval,
} from "@bankai/core";
import { mkdir } from "node:fs/promises";
import { join } from "node:path";

export interface EvalOptions {
  set: string;
  projects: string;
  fake?: boolean;
  crop: boolean; // commander: --no-crop sets this false
  out: string;
}

/** Score a set; exit 1 if anything was fabricated (record or note claim), so CI fails on it. */
export async function evalCommand(opts: EvalOptions): Promise<number> {
  await loadUserEnv();
  let models;
  let noteModels;
  if (opts.fake) {
    models = await fakeModelsFor(opts.set);
    noteModels = await fakeNoteModelsFor(opts.set);
  } else {
    const live = liveModels(modelConfig());
    models = () => live;
    const { speech, extract } = live;
    if (speech && extract) noteModels = () => ({ speech, extract });
  }
  const result = await runEval({
    set: opts.set,
    projectRoot: opts.projects,
    models,
    noCrop: !opts.crop,
    noteModels,
  });

  await mkdir(opts.out, { recursive: true });
  // One record per case and per labelled field, so every number in the report traces to a row.
  const lines = [
    ...result.cases.map((c) =>
      JSON.stringify({
        type: "case",
        id: c.id,
        kind: c.kind,
        correct: c.correct,
        correct_if_answered: c.correctIfAnswered,
        fabricated: c.fabricated,
        split: c.split,
        tier: c.tier,
        generator: c.generator,
        expected: c.expected,
        actual: c.actual,
      }),
    ),
    ...result.fields.map((f) => JSON.stringify({ type: "field", ...f })),
    // Case costs (actual.cost_usd) plus these label costs add up to the report's total.
    ...result.labelCosts.map((l) => JSON.stringify({ type: "label_cost", ...l })),
    ...(result.notes?.cases ?? []).map((c) => JSON.stringify({ type: "note", ...c })),
  ];
  await Bun.write(join(opts.out, "results.jsonl"), `${lines.join("\n")}\n`);
  const report = renderReport(result, { set: opts.set });
  await Bun.write(join(opts.out, "EVAL_REPORT.md"), report);
  console.log(report);
  return result.fabricated > 0 || (result.notes?.fabricated ?? 0) > 0 ? 1 : 0;
}

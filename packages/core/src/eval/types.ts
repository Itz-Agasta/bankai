import type { Models } from "../models/env";
import type { NotesResult } from "./notes";
import type { Field, Scenario, ScenarioKind, Split, Verdict } from "@bankai/schemas";
import type { Tier } from "./tier";

/** Models for one case, given its photos (live runs return the same pair; fakes script per photo). */
export type ModelsFor = (photos: string[]) => Models;

export interface CaseResult {
  id: string;
  kind: ScenarioKind;
  expected: Scenario["expected"];
  actual: Verdict;
  correct: boolean;
  correctIfAnswered: boolean;
  fabricated: boolean;
  split: Split;
  tier: Tier;
  generator: string | null;
}

export interface FieldResult {
  photo: string;
  field: Field;
  expected: string;
  actual: string | null;
  correct: boolean;
  split: Split;
  tier: Tier;
  generator: string | null;
}

/** Metrics for one split, tier and generator, so synthetic numbers never hide inside real ones. */
export interface EvalGroup {
  split: Split;
  tier: Tier;
  generator: string | null;
  cases: number;
  fields: number;
  verdictAccuracy: number | null;
  selectiveAccuracy: number | null;
  coverage: number | null;
  fieldAccuracy: number | null;
}

export interface EvalResult {
  cases: CaseResult[];
  fields: FieldResult[];
  /** Every split, tier and generator present in the run. */
  groups: EvalGroup[];
  /** Held-out (test) split only; null when there was nothing to measure. */
  fieldAccuracy: number | null;
  verdictAccuracy: number | null;
  selectiveAccuracy: number | null;
  coverage: number | null;
  fabricated: number;
  /** Whole run: every case's verdict cost plus every label's perception cost. */
  costUsd: number;
  labelCosts: { photo: string; costUsd: number }[];
  meanLatencyMs: number;
  models: string[];
  noCrop: boolean;
  /** Site notes; null when the set has none. */
  notes: NotesResult | null;
}

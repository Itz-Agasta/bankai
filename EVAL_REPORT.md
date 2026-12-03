# Bankai eval report

Set: `eval` | 65 scenarios, 466 labelled fields | nameplate crop | 2026-12-03T15:55:34.012Z
Models: google/gemini-3.8-flash, openai/gpt-6.1-terra, whisper-large-v3-turbo

Headline numbers: held-out (test) split only, all tiers pooled; the `real` rows under By tier show real photos alone. Fabrication counts every split.

| Metric | Value |
|---|---|
| Verdict accuracy | 97.1% |
| Selective accuracy (answered cases) | 100.0% |
| Coverage (not handed to a human) | 76.5% |
| Field accuracy | 78.4% |
| Fabricated records | 0 |
| Cost, whole run | $0.7378 |
| Mean latency per case | 15.8 s |

Cold run on 2026-12-03: empty answer cache, every photo and note read live, so cost and latency are what a fresh run costs. Latency is wall clock per case: median 16.3 s, p90 22.8 s, max 33.0 s (the 2026-12-02 cold run took a median 64 s). The one wrong case, `s025`, went to a person. [BENCHMARK.md](BENCHMARK.md) compares this setup with the others we measured. Earlier label fixes, each changed to what its photo shows: `nersc-esb-whole`, `mge-pdu-e-plate`, `mge-pdu-e-plate-hard` (commit `be33156`) and `nersc-pdu2-plate-angle`; `s007-pdu-e-hall-1` key back to `confirmed` (Project Alpha approves MGE PM126-42-075 for PDU-E, SUB-15).

## Abstention threshold

Still the hand-set 0.7, not calibrated. `eval/calibrate.py` fits only on real photos, because live inputs are real and synthetic plates score on a different confidence range. The 5% target needs at least 19 answered real cases with none wrong. On this run 3 of the 12 real calibration cases were answered (coverage 25%), so the calibrator refuses to fit, and the threshold stays hand-set until it can.

## By tier

| Split | Tier | Generator | Cases | Verdict | Selective | Coverage | Fields | Field accuracy |
|---|---|---|---|---|---|---|---|---|
| calibration | real | - | 12 | 100.0% | 100.0% | 25.0% | 84 | 66.7% |
| calibration | synthetic | gpt-image-2 | 14 | 100.0% | 100.0% | 100.0% | 86 | 90.7% |
| calibration | synthetic | nano-banana-2 | 5 | 100.0% | 100.0% | 100.0% | 46 | 84.8% |
| test | real | - | 14 | 92.9% | 100.0% | 50.0% | 106 | 68.9% |
| test | synthetic | gpt-image-2 | 14 | 100.0% | 100.0% | 100.0% | 98 | 89.8% |
| test | synthetic | nano-banana-2 | 6 | 100.0% | 100.0% | 83.3% | 46 | 76.1% |

## By scenario kind

| Kind | Correct |
|---|---|
| correct | 9/9 |
| not_in_project | 8/8 |
| partial_shipment | 8/8 |
| spec_mismatch | 8/8 |
| superseded_revision | 7/8 |
| unapproved_substitution | 8/8 |
| unreadable | 8/8 |
| wrong_location | 8/8 |

## Wrong cases

A case is right only when status, unit and the set of failing checks all match, plus the candidate list when the scenario gives one.

- `s025-tx1-yard-4`: expected flagged TX-1 (location, revision), got needs_human - (no failing checks)

## Site notes

30 notes | Models: whisper-large-v3-turbo, google/gemini-3.8-flash

| Metric | Value |
|---|---|
| Status accuracy | 80.0% |
| Claim precision | 89.7% |
| Claim recall | 76.5% |
| Fabricated claims | 0 |
| Cost, notes | $0.0527 |
| Mean latency per note | 4.7 s |

- `n001-gen1-set-pad-b`: expected confirmed with 1 claims, got needs_human, 1 matched of 1 returned
- `n014-load-bank-3-days`: expected flagged with 1 claims, got needs_human, 0 matched of 0 returned
- `n015-gen2-set-2-weeks`: expected flagged with 1 claims, got needs_human, 0 matched of 0 returned
- `n016-crac7-1-week-action`: expected flagged with 2 claims, got needs_human, 0 matched of 1 returned
- `n020-crah1-wrong-hall`: expected flagged with 1 claims, got needs_human, 0 matched of 1 returned
- `n022-crac10-wrong-hall`: expected flagged with 1 claims, got needs_human, 0 matched of 0 returned
- `n027-pump1-commissioning-delay`: expected needs_human with 1 claims, got needs_human, 0 matched of 0 returned
- `n028-gen2-not-set`: expected needs_human with 1 claims, got needs_human, 0 matched of 0 returned
- `n029-generator-pad-b-set`: expected needs_human with 1 claims, got needs_human, 1 matched of 2 returned

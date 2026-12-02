# Bankai eval report

Set: `eval` | 65 scenarios, 466 labelled fields | nameplate crop | 2026-12-02T00:18:14.123Z
Models: gemini-3.5-flash-lite, gemini-3.8-flash, openai/gpt-6.1-terra, whisper-large-v3-turbo

Headline numbers: held-out (test) split only, all tiers pooled; the `real` rows under By tier show real photos alone. Fabrication counts every split.

| Metric | Value |
|---|---|
| Verdict accuracy | 91.2% |
| Selective accuracy (answered cases) | 100.0% |
| Coverage (not handed to a human) | 70.6% |
| Field accuracy | 78.4% |
| Fabricated records | 0 |
| Cost, whole run | $0.9840 |
| Mean latency per case | 71.7 s |

Cold run on 2026-12-02: empty answer cache, every photo and note read live, so cost and latency are what a fresh run costs. The cached run on 2026-11-29 had 97.1% verdict accuracy and 76.5% coverage. This run handed two more cases to a person (`s008`, `s048`; `s025` already went to one). They count against verdict accuracy, but no answered case was wrong. Latency per case: median 64 s, p90 123 s. That's well above the 11.9 s measured for live cases on 2026-11-29, and we haven't found out why yet. Earlier label fixes, each changed to what its photo shows: `nersc-esb-whole`, `mge-pdu-e-plate`, `mge-pdu-e-plate-hard` (commit `be33156`) and `nersc-pdu2-plate-angle`; `s007-pdu-e-hall-1` key back to `confirmed` (Project Alpha approves MGE PM126-42-075 for PDU-E, SUB-15).

## Abstention threshold

Still the hand-set 0.7, not calibrated. `eval/calibrate.py` fits only on real photos, because live inputs are real and synthetic plates score on a different confidence range. The 5% target needs at least 19 answered real cases with none wrong. On this run only 1 of the 12 real calibration cases was answered (coverage 8.3%), so the calibrator refuses to fit, and the threshold stays hand-set until it can.

## By tier

| Split | Tier | Generator | Cases | Verdict | Selective | Coverage | Fields | Field accuracy |
|---|---|---|---|---|---|---|---|---|
| calibration | real | - | 12 | 83.3% | 100.0% | 8.3% | 84 | 63.1% |
| calibration | synthetic | gpt-image-2 | 14 | 100.0% | 100.0% | 100.0% | 86 | 90.7% |
| calibration | synthetic | nano-banana-2 | 5 | 100.0% | 100.0% | 100.0% | 46 | 87.0% |
| test | real | - | 14 | 78.6% | 100.0% | 35.7% | 106 | 66.0% |
| test | synthetic | gpt-image-2 | 14 | 100.0% | 100.0% | 100.0% | 98 | 92.9% |
| test | synthetic | nano-banana-2 | 6 | 100.0% | 100.0% | 83.3% | 46 | 76.1% |

## By scenario kind

| Kind | Correct |
|---|---|
| correct | 8/9 |
| not_in_project | 8/8 |
| partial_shipment | 8/8 |
| spec_mismatch | 8/8 |
| superseded_revision | 5/8 |
| unapproved_substitution | 7/8 |
| unreadable | 8/8 |
| wrong_location | 8/8 |

## Wrong cases

A case is right only when status, unit and the set of failing checks all match, plus the candidate list when the scenario gives one.

- `s008-tx1-yard-1`: expected confirmed TX-1 (no failing checks), got needs_human - (no failing checks)
- `s021-ats-ui-a-rm-2`: expected flagged ATS-UI-A (location, revision), got needs_human ATS-UI-A (location, revision)
- `s022-ats-ui-a-rm-2-angle`: expected flagged ATS-UI-A (location, revision), got needs_human ATS-UI-A (location, revision)
- `s025-tx1-yard-4`: expected flagged TX-1 (location, revision), got needs_human - (no failing checks)
- `s048-ats-edpa-zenith-angle`: expected flagged ATS-EDPA (substitution), got needs_human ATS-EDPA (substitution)

## Site notes

30 notes | Models: whisper-large-v3-turbo, gemini-3.8-flash

| Metric | Value |
|---|---|
| Status accuracy | 86.7% |
| Claim precision | 87.1% |
| Claim recall | 79.4% |
| Fabricated claims | 0 |
| Cost, notes | $0.0482 |
| Mean latency per note | 8.9 s |

Same cold run. Status accuracy is 86.7%, and every miss went to a person: no note gave a wrong answer. An earlier cached run had n030 come back `flagged`. On this run the model extracted its missing part, which isn't on the PO, so it went to a person. Extraction isn't stable from run to run. n002, n006 and n015 have each come back right on one run and with no usable claims on another, so expect a few points of swing between runs. n014: the model picks the wrong activity (A20, lured by "cable crew"), and grounding drops it. n016 and n022: Whisper hears CRAC as "Crack", and no alias was added (D51).

- `n014-load-bank-3-days`: expected flagged with 1 claims, got needs_human, 0 matched of 0 returned
- `n016-crac7-1-week-action`: expected flagged with 2 claims, got needs_human, 0 matched of 1 returned
- `n020-crah1-wrong-hall`: expected flagged with 1 claims, got needs_human, 0 matched of 2 returned
- `n022-crac10-wrong-hall`: expected flagged with 1 claims, got needs_human, 0 matched of 0 returned
- `n027-pump1-commissioning-delay`: expected needs_human with 1 claims, got needs_human, 0 matched of 0 returned
- `n028-gen2-not-set`: expected needs_human with 1 claims, got needs_human, 0 matched of 0 returned
- `n029-generator-pad-b-set`: expected needs_human with 1 claims, got needs_human, 1 matched of 2 returned

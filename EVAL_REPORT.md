# Bankai eval report

Set: `eval` | 65 scenarios, 466 labelled fields | nameplate crop | 2026-11-29T17:21:13.464Z
Models: gemini-3.8-flash, openai/gpt-6.1-terra; site notes: whisper-large-v3-turbo, gemini-3.8-flash

Headline numbers: held-out (test) split only, all tiers pooled; the `real` rows under By tier show real photos alone. Fabrication counts every split.

| Metric | Value |
|---|---|
| Verdict accuracy | 97.1% |
| Selective accuracy (answered cases) | 100.0% |
| Coverage (not handed to a human) | 76.5% |
| Field accuracy | 78.4% |
| Fabricated records | 0 |
| Cost, whole run | $0.1963 live, not a full-run cost: 36 of 65 cases and 111 of 133 label reads reused cached answers. A case that called the models cost $0.0035 on average |
| Mean latency per case | 11.9 s for a case that called the models (5.3 s across all cases, cached ones included) |

Scored live on 2026-11-29 after four engine fixes (433 V accepted as a voltage, a description after the model name is the same model, the ordered model under another maker name goes to a human, a tagged photo with no nameplate is still read), then re-scored from the answer cache after one key fix: `s007-pdu-e-hall-1` is a `correct` scenario whose key had become a substitution fail, carried over from the strict maker compare; Project Alpha approves MGE PM126-42-075 for PDU-E (SUB-15), so the key is back to `confirmed` with no failing checks. Earlier label fixes, each changed to what its photo shows: `nersc-esb-whole`, `mge-pdu-e-plate`, `mge-pdu-e-plate-hard` (commit `be33156`) and `nersc-pdu2-plate-angle`.

## Abstention threshold

Still the hand-set 0.7, not calibrated. `eval/calibrate.py` fits only on real photos, because live inputs are real and synthetic plates score on a different confidence range (real 0.5 to 0.88, synthetic 0.96 to 1.0). The 5% target needs at least 19 answered real cases with none wrong. Only 3 of the 12 real calibration cases link to a unit, so the calibrator refuses to fit, and the threshold stays hand-set until it can.

## By tier

| Split | Tier | Generator | Cases | Verdict | Selective | Coverage | Fields | Field accuracy |
|---|---|---|---|---|---|---|---|---|
| calibration | real | - | 12 | 83.3% | 100.0% | 8.3% | 84 | 63.1% |
| calibration | synthetic | gpt-image-2 | 14 | 100.0% | 100.0% | 100.0% | 86 | 90.7% |
| calibration | synthetic | nano-banana-2 | 5 | 100.0% | 100.0% | 100.0% | 46 | 87.0% |
| test | real | - | 14 | 92.9% | 100.0% | 50.0% | 106 | 67.0% |
| test | synthetic | gpt-image-2 | 14 | 100.0% | 100.0% | 100.0% | 98 | 91.8% |
| test | synthetic | nano-banana-2 | 6 | 100.0% | 100.0% | 83.3% | 46 | 76.1% |

## By scenario kind

| Kind | Correct |
|---|---|
| correct | 9/9 |
| not_in_project | 8/8 |
| partial_shipment | 8/8 |
| spec_mismatch | 8/8 |
| superseded_revision | 5/8 |
| unapproved_substitution | 8/8 |
| unreadable | 8/8 |
| wrong_location | 8/8 |

## Wrong cases

A case is right only when status, unit and the set of failing checks all match, plus the candidate list when the scenario gives one.

- `s021-ats-ui-a-rm-2`: expected flagged ATS-UI-A (location, revision), got needs_human ATS-UI-A (location, revision)
- `s022-ats-ui-a-rm-2-angle`: expected flagged ATS-UI-A (location, revision), got needs_human ATS-UI-A (location, revision)
- `s025-tx1-yard-4`: expected flagged TX-1 (location, revision), got needs_human - (no failing checks)

## Site notes

30 notes | Models: whisper-large-v3-turbo, gemini-3.8-flash (gemini-3.5-flash-lite when it fails)

| Metric | Value |
|---|---|
| Status accuracy | 76.7% |
| Claim precision | 85.7% |
| Claim recall | 70.6% |
| Fabricated claims | 0 |
| Cost, notes | $0.0042 this run (most notes reused cached answers); $0.0453 for all 30 live |
| Mean latency per note | 19.3 s live (2.3 s this run, cached ones included) |

Scored on 2026-12-02. The first live run of all 30 notes got 70.0% status accuracy. Two of its answers were wrong instead of handed off: n024 and n030 say a unit is missing its "fuel polishing unit", which isn't on the PO line. After the fix (an issue that names no PO component goes to a person), n024 goes to a person. n030 still comes back `flagged`: its location conflict is real, but the model never extracted the missing part, so nothing sent it to a person. Every other miss is a hand-off. Extraction is not stable from run to run: n002, n006 and n015 have each come back right on one run and with no usable claims on another, sometimes after the main model failed and the fallback answered. Whisper hears CRAC as "Crack", so n016 and n022 go to a person; no alias was added (D51).

- `n006-pump1-installed`: expected confirmed with 1 claims, got needs_human, 0 matched of 0 returned
- `n014-load-bank-3-days`: expected flagged with 1 claims, got needs_human, 0 matched of 0 returned
- `n015-gen2-set-2-weeks`: expected flagged with 1 claims, got needs_human, 0 matched of 0 returned
- `n016-crac7-1-week-action`: expected flagged with 2 claims, got needs_human, 0 matched of 1 returned
- `n020-crah1-wrong-hall`: expected flagged with 1 claims, got needs_human, 0 matched of 2 returned
- `n022-crac10-wrong-hall`: expected flagged with 1 claims, got needs_human, 0 matched of 0 returned
- `n027-pump1-commissioning-delay`: expected needs_human with 1 claims, got needs_human, 0 matched of 0 returned
- `n028-gen2-not-set`: expected needs_human with 1 claims, got needs_human, 0 matched of 0 returned
- `n029-generator-pad-b-set`: expected needs_human with 1 claims, got needs_human, 1 matched of 2 returned
- `n030-gen3-pad-e-fuel-polishing`: expected needs_human with 2 claims, got flagged, 1 matched of 1 returned

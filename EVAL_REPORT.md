# Bankai eval report

Set: `eval` | 65 scenarios, 466 labelled fields | nameplate crop | 2026-11-29T16:08:30.886Z
Models: gemini-3.8-flash, openai/gpt-6.1-terra

Headline numbers: held-out (test) split only, all tiers pooled; the `real` rows under By tier show real photos alone. Fabrication counts every split.

| Metric | Value |
|---|---|
| Verdict accuracy | 76.5% |
| Selective accuracy (answered cases) | 82.6% |
| Coverage (not handed to a human) | 67.6% |
| Field accuracy | 77.2% |
| Fabricated records | 0 |
| Cost, whole run | $0.3495 (first live run) |
| Mean latency per case | 2.6 s (first live run) |

Re-scored from the answer cache after label fixes made once the first live run was in. Each label was changed to what its photo shows: `nersc-esb-whole` (tag and maker are legible), `mge-pdu-e-plate` and `mge-pdu-e-plate-hard`, and `nersc-pdu2-plate-angle` (tag, voltage and phase are legible). Commits `be33156` and the PR #25 review fix.

## Abstention threshold

Still the hand-set 0.7, not calibrated. `eval/calibrate.py` fits only on real photos, because live inputs are real and synthetic plates score on a different confidence range (real 0.5 to 0.88, synthetic 0.92 to 1.0). The 5% target needs at least 19 answered real cases with none wrong. Only 3 of the 12 real calibration cases link to a unit, so the calibrator refuses to fit, and the threshold stays hand-set until it can.

## By tier

| Split | Tier | Generator | Cases | Verdict | Selective | Coverage | Fields | Field accuracy |
|---|---|---|---|---|---|---|---|---|
| calibration | real | - | 12 | 75.0% | n/a | 0.0% | 84 | 60.7% |
| calibration | synthetic | gpt-image-2 | 14 | 100.0% | 100.0% | 100.0% | 86 | 90.7% |
| calibration | synthetic | nano-banana-2 | 5 | 60.0% | 60.0% | 100.0% | 46 | 87.0% |
| test | real | - | 14 | 64.3% | 75.0% | 28.6% | 106 | 65.1% |
| test | synthetic | gpt-image-2 | 14 | 100.0% | 100.0% | 100.0% | 98 | 91.8% |
| test | synthetic | nano-banana-2 | 6 | 50.0% | 40.0% | 83.3% | 46 | 73.9% |

## By scenario kind

| Kind | Correct |
|---|---|
| correct | 8/9 |
| not_in_project | 8/8 |
| partial_shipment | 8/8 |
| spec_mismatch | 3/8 |
| superseded_revision | 5/8 |
| unapproved_substitution | 5/8 |
| unreadable | 8/8 |
| wrong_location | 7/8 |

## Wrong cases

A case is right only when status, unit and the set of failing checks all match, plus the candidate list when the scenario gives one.

- `s009-esb-a-yard-1`: expected confirmed ESB-A (no failing checks), got needs_human ESB-A (no failing checks)
- `s016-pdu-e-hall-2`: expected flagged PDU-E (location), got flagged PDU-E (substitution, location)
- `s021-ats-ui-a-rm-2`: expected flagged ATS-UI-A (location, revision), got needs_human ATS-UI-A (location, revision)
- `s022-ats-ui-a-rm-2-angle`: expected flagged ATS-UI-A (location, revision), got needs_human ATS-UI-A (location, revision)
- `s025-tx1-yard-4`: expected flagged TX-1 (location, revision), got needs_human - (no failing checks)
- `s026-gen5-433v`: expected flagged GEN-5 (spec), got confirmed GEN-5 (no failing checks)
- `s027-gen5-433v-angle`: expected flagged GEN-5 (spec), got confirmed GEN-5 (no failing checks)
- `s028-gen5-433v-tag`: expected flagged GEN-5 (spec), got confirmed GEN-5 (no failing checks)
- `s029-tx4-2000kva`: expected flagged TX-4 (spec), got flagged TX-4 (spec, substitution)
- `s031-tx4-2000kva-tag`: expected flagged TX-4 (spec), got flagged TX-4 (spec, substitution)
- `s047-ats-edpa-zenith`: expected flagged ATS-EDPA (substitution), got needs_human ATS-EDPA (no failing checks)
- `s048-ats-edpa-zenith-angle`: expected flagged ATS-EDPA (substitution), got needs_human ATS-EDPA (no failing checks)
- `s049-ats-edpa-zenith-tag`: expected flagged ATS-EDPA (substitution), got needs_human ATS-EDPA (no failing checks)

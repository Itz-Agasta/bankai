# How we chose Bankai's models

Bankai reads a nameplate with two model families and lets rules decide the verdict. We measured seven setups for that reading step on the same set of 65 scenarios, and report the 34 held out for testing. The current setup, Gemini 3.8 Flash through Vertex with GPT-6.1 Terra as the checker, scores 97.1% verdict accuracy with no wrong answers among the cases it answers, and checks a unit in a median 16.3s (90th percentile, or p90, 22.8s). Every alternative we tried scored lower on accuracy, coverage or both. The full current run is in [EVAL_REPORT.md](EVAL_REPORT.md).

## What the benchmark measures

Each scenario is one unit on a site walk: one to three photos, a location, and the verdict a person wrote down for it before Bankai saw it. The set and its splits are described in [the dataset guide](docs/dataset.md#splits-and-metrics). The numbers here use these metrics:

- **Verdict accuracy:** the share of held-out scenarios where status, unit and the set of failing checks all match the key, plus the list of candidate units when the scenario gives one. A case handed to a person counts as wrong.
- **Selective accuracy:** accuracy on the cases Bankai answered itself. This is the trust number: 100% means no confident wrong answer.
- **Coverage:** the share of cases Bankai answered instead of handing to a person.
- **Real test:** the same three numbers on real photos only (14 held-out cases), because synthetic plates are easier.
- **Fabricated records:** a verdict that names a unit the project doesn't have, or names any unit when the scenario's unit isn't in the project. It counts every split, not only the test split. Every row in this file has 0. A check that ends up without a citation is turned into `unknown` before output, and the verdict goes to a person.
- **Latency:** wall-clock time per case, from photos in to verdict out.

## Results

Every setup ran against the same 65 scenarios and 466 labelled fields; the accuracy columns cover the 34 held-out test cases. The first two rows are full cold runs: empty answer cache, every model call live.

| Setup | Verdict | Selective | Coverage | Real test (verdict / selective / coverage) | Latency per case | Cost, whole run |
|---|---|---|---|---|---|---|
| Current: Gemini 3.8 Flash via Vertex, Terra checker | 97.1% | 100% | 76.5% | 92.9% / 100% / 50.0% | median 16.3s, p90 22.8s | $0.74 |
| Before: same models, direct Gemini API with a response schema, photos read in turn | 91.2% | 100% | 70.6% | 78.6% / 100% / 35.7% | median 64s, p90 123s | $0.98 |

The experiments below changed one part of the current setup at a time. They ran before the voltage fix and the checker-timeout change landed (see [what changed along the way](#what-changed-along-the-way)), so compare them with the baseline row, not with the final one.

| Experiment | Verdict | Selective | Coverage | Real test (verdict / selective / coverage) |
|---|---|---|---|---|
| Baseline for experiments | 94.1% | 96.2% | 76.5% | 85.7% / 85.7% / 50.0% |
| Self-hosted Qwen3-VL-8B as checker | 85.3% | 100% | 64.7% | 78.6% / 100% / 35.7% |
| Checker transcribes the plate instead of filling fields | 88.2% | 95.8% | 70.6% | 71.4% / 80.0% / 35.7% |
| Gemini 3.7 Flash as the primary reader | 91.2% | 100% | 70.6% | 78.6% / 100% / 35.7% |
| Hosted Qwen3.8 Flash as checker | 85.3% | 95.7% | 67.6% | 64.3% / 75.0% / 28.6% |

## Why each alternative lost

Each experiment tested one idea that looked promising on paper. Here is what the numbers showed:

- **Self-hosted Qwen3-VL-8B (vLLM on one L40S GPU):** the fastest and steadiest checker, at 5.2s median and 5.9s p90 per read against Terra's 7.5s and 13.5s. Its reads were sloppier, though: doubled letters in maker names, a painted tag returned as the model number. The two readers disagreed more often, so more cases went to a person and coverage fell 12 points.
- **Transcribing checker:** research on document extraction suggests a “list every line” prompt fails differently from a “fill these fields” prompt, which should make disagreement more informative. On nameplates it lowered real-photo accuracy from 85.7% to 71.4% and real-photo coverage from 50% to 35.7%.
- **Gemini 3.7 Flash:** it scores level with 3.8 Flash on public vision leaderboards and costs about 10% less. It read the same text, but answered more slowly (6.0s median and 18.8s p90 per read, against 5.4s and 9.6s) and covered fewer cases.
- **Hosted Qwen3.8 Flash:** five to nine times cheaper per token than Gemini Flash. With its default reasoning, 7 of 10 reads passed our 20s timeout. With reasoning off it answered in 3s to 8s but scored lowest on real photos.

The experiments that swapped the checker reused the baseline's primary answers, so only the checker changed between runs. Their per-case latency in the eval isn't comparable for that reason; the per-read timings above come from separate paired runs on 10 plates, with both models called at the same moment.

## What changed along the way

The jump from 64s to 16s came from one external cause and three of our own. The cold run before this work showed the slowdown; tracing each model call found these causes:

1. **Structured output on Gemini 3.8 Flash:** since late November 2026, requests that carry a response schema have answered two to six times slower ([Google forum report](https://discuss.ai.google.dev/t/gemini-3-8-flash-time-to-first-byte-jumped-from-2-s-to-13-59-s-when-responseschema-is-set-since-nov-23-24/207535)). Bankai now asks for plain JSON with the schema in the prompt and still validates every reply against it. On six plates the same read took 4.8s median instead of 12s, with identical fields.
2. **Routing:** the same model through OpenRouter on Google's Vertex servers answered in 3.2s to 5.7s, while the direct Gemini API spiked to 31s in the same minutes. Bankai routes through Vertex and keeps the direct API as its fallback.
3. **Serial photos:** each photo waited for the one before it. Photos of one unit are now read at once, so a two-photo case went from 106s to 15s.
4. **Thinking level and timeout:** vision calls ran at the model's default thinking level and the fallback waited 60s. Calls now use low thinking and fall back after 20s; if the checker times out, the primary's reading stands unconfirmed and confidence drops instead of the check failing.

Tracing also found two reading bugs, both fixed:

- **Close-up plates:** when a plate filled the frame, the locate step found no box and Bankai reported “no nameplate found”. It now reads the whole photo in that case.
- **Input and output voltage:** a power distribution unit (PDU) plate prints `INPUT 480` and `OUTPUT 120/208`. Both models returned the output, so the spec check failed against the purchase order's 480 V. The read prompt now asks for the input voltage, which is the side the spec rule compares.

The close-up fix was already in the experiment baseline. The voltage fix turned `s007`, the baseline’s one wrong answer, right. Two more cases, `s021` and `s022`, went to a person on the baseline run and were answered correctly on the final run; with 14 real test cases, a swing of that size between runs is expected.

## Designs we ruled out without a full run

Some options didn't need an eval to rule out. These are the reasons:

- **Document optical character recognition (OCR) models such as Docling, PaddleOCR-VL and GLM-OCR:** they lead benchmarks on scanned pages and PDFs, return text rather than fields, and would still need a model to map text to fields. A GPU dependency would also make the Model Context Protocol (MCP) server harder for you to run.
- **Gemini priority tier:** it needs a billing account that has spent $100 and is at least three days old.
- **Qwen3.8 Max:** its weights aren't public, and the hosted version costs $2 per million input tokens, about 2.4 times Gemini Flash.

## Limits

These numbers come from a small set, so read them with these caveats in mind:

- **Real photos are few:** 14 held-out real cases. One case moves real-photo accuracy by 7 points.
- **The threshold isn't calibrated:** confidence above 0.7 lets Bankai answer. `eval/calibrate.py` needs 19 answered real cases with none wrong before it will fit a threshold, and this run answered 3 of 12.
- **Voice notes vary from run to run:** status accuracy on the 30 voice notes was 80.0% on the final run and 86.7% on the run before it. Claim extraction changes between runs on the same audio, and we haven't separated that noise from the JSON-mode change.
- **Experiment code isn't in the repo:** the Qwen and transcription checkers were throwaway branches. Their numbers are recorded here; only the current setup and the Gemini 3.7 Flash run can be reproduced from this repo.

## Run it yourself

The eval scores whatever models your environment selects. It needs `GEMINI_API_KEY`, `OPENROUTER_API_KEY` and `GROQ_API_KEY` in `.env`. Run it from the repo root with an empty cache directory so every call is live:

```sh
BANKAI_CACHE_DIR=$(mktemp -d) bun apps/cli/src/main.ts eval
```

It writes `eval/out/EVAL_REPORT.md` and `eval/out/results.jsonl`. To try another primary model, set `BANKAI_VISION_MODEL` (for example `google/gemini-3.7-flash`) and add its price to `PRICES` in `packages/core/src/models/config.ts`; Bankai refuses to run a model it can't price.

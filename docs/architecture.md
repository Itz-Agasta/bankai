# How Bankai works

One core library serves four entry points: an MCP server, a command line, an HTTP API for the phone app, and a skill for coding agents. A photo check goes through five stages: perceive, link, decide, calibrate, act. A delivery check skips linking and calibration, and a site note adds grounding.

![Perceive, link, decide, calibrate, act: models read, records link, seven rules decide, the 0.7 gate hands off, a person approves writes.](assets/how-it-decides.png)

## The principle

The AI perceives, rules decide, a human approves. Models never write records, rules are pure functions you can unit-test, and writes wait for a person. Three gates enforce it before anything leaves Bankai:

![Three gates: no source, no claim; unsure goes to a person; nothing written without a yes.](assets/three-gates.png)

## Pipeline

Each stage feeds the next:

1. **Perceive photos**: Gemini finds the nameplate, crops it and re-reads it at full resolution, and a second model family (through OpenRouter) reads the same crop. When there is a painted tag but no nameplate, both models read the whole photo, since maker and model can sit on a badge. Fields both models agree on are trusted. Validators check voltage sets, plausible ratings and serial formats, and a failing field becomes `unknown`, never a guess. A missing required field becomes a retake request naming the region and why.
2. **Perceive audio**: Groq Whisper transcribes with word timestamps, prompted with the project’s tags. A large language model (LLM) extracts typed claims (`status`, `date_change`, `issue`, `decision`, `action_item`), each pinned to a time span.
3. **Ground claims**: a claim is dropped when its key terms (tag, place, day count, date, component, status verb, and for a delay the activity) aren’t spoken inside its span. Fields the model filled but nobody said are cleared, and the claim is kept.
4. **Remove names**: names the rules can spot become `[name]` before the LLM reads the transcript, and names the LLM flags are removed from the transcript, quotes and claims it returns.
5. **Link**: tags are normalized (`GEN 3`, `G-3` and `Generator 3` become `GEN-3`), then matched on exact keys first and on optical character recognition (OCR) aware distance for model numbers. When units tie, both models re-read only the printed field they differ on, and Bankai links a unit only when exactly one fits.
6. **Decide**: pure rules check identity, spec, substitution, location, revision, completeness and schedule impact. Schedule impact is a range from best, likely and worst durations. On a photo it runs when location or revision fails: the unit has to be set again, so its own set activity's duration is the delay. Once the status is set, a second rule turns the checks into `install_readiness`, for delivery checks too: `needs_human` always gives `unknown`; otherwise `ready` only when every check except schedule impact passed, `blocked` with the failing checks named, and `unknown` for the rest.
7. **Calibrate**: confidence blends model agreement, link score and margin, and rating coverage. A unit is answered when confidence clears a threshold, still the hand-set 0.7: `eval/calibrate.py` fits one with a 5% risk target on the real photos in the calibration split once there are enough of them. The status is `confirmed`, `flagged` or `needs_human`.
8. **Act**: Bankai only proposes updates. A person approves each one, every decision goes to an append-only audit log, and people appear as role IDs.

## Entry points

One core library runs the pipeline behind every entry point, so a verdict carries the same checks and citations wherever it comes from.

![One core, four ways in: MCP server, CLI, HTTP API and phone app, SKILL.md.](assets/one-core.png)

The MCP server has 5 tools:

| Tool | Input | Returns |
|---|---|---|
| `verify_equipment` | `photos`, `location?`, `components?` | Verdict and proposed updates |
| `check_delivery` | `po`, `line?`, `ticket?`, `photos?` | Verdict on completeness and proposed updates |
| `process_site_note` | `audio` | Claims with time spans, proposed updates, the redacted transcript, and dropped claims |
| `apply_update` | `update_id`, `approved_by` | The approved update (the only write) |
| `explain` | A verdict, note or update id | The stored record and every pipeline step |

The other entry points share the same core:

- **Command line**: `bankai verify`, `note`, `status`, `eval`, `mcp` (stdio MCP) and `serve` (HTTP)
- **HTTP API**: the JSON API the phone app calls, plus MCP over HTTP at `/mcp`. See [web-api.md](web-api.md).
- **Phone web app**: capture photos or audio, pick a room, see the result card, open evidence, approve or reject updates
- **Skill**: `skills/bankai/SKILL.md` teaches an agent when to call each tool and how to read the results

A full check over MCP, from photo to approved update:

![One check over MCP: the super sends a photo, Amber calls verify_equipment, Bankai reads the records and returns a flagged verdict, the super approves, apply_update writes.](assets/mcp-sequence.png)

## Memory and trace

Bankai keeps state between runs:

- **Memory**: a SQLite store at `.bankai/state.db` keeps verdicts, notes, open items and proposed updates across restarts
- **Trace**: every pipeline step records its input hash, summary, model, latency and cost, and `explain` returns it
- **Replay**: `bankai serve --demo` answers from recorded model responses first; with `OPENROUTER_API_KEY` or `GEMINI_API_KEY` set, an unrecorded photo goes to the live models, and an unrecorded note too when `GROQ_API_KEY` is also set. Without keys, or with `BANKAI_REPLAY=1`, it answers only what was recorded

## Project data

Bankai reads structured exports, not PDFs: equipment schedule, drawing register, purchase orders, submittals, schedule and deliveries. The sample project, Project Alpha, is a synthetic 12 MW data center in Navi Mumbai. Templates in `data/templates/` and [data-format.md](data-format.md) let anyone load their own project.

Uploaded photos are stored and read without EXIF, XMP or IPTC metadata (GPS, device, time), and CI fails on any eval photo committed with it.

## Evaluation

![Eval results on the held-out split: 100% selective accuracy, 97.1% verdict accuracy, 0 fabricated across all 65 cases.](assets/eval-results.png)

`bankai eval` scores Bankai on labelled nameplate photos and verification scenarios, and on synthetic voice notes when the set has them. It reports field accuracy, verdict accuracy, selective accuracy against coverage, fabricated records, and cost and latency per run, with real and synthetic photos on separate rows. CI runs it on the fixture set with scripted models on every pull request. A blind set, written without reading the rules, is scored once before submission.

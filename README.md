<h1 align="center">Bankai</h1>

<p align="center"><b>Amber can hear the site. Now it can see it.</b><br>A site photo or voice note in. A verdict with a source for every claim out, or "needs a human".</p>

<p align="center">
  <a href="https://github.com/Itz-Agasta/bankai/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/Itz-Agasta/bankai/actions/workflows/ci.yml/badge.svg"></a>
  <img alt="MCP 2026-07-28" src="https://img.shields.io/badge/MCP-2026--07--28-111111">
  <img alt="Bun 1.4" src="https://img.shields.io/badge/Bun-1.4-f5a524">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-strict-3178c6">
  <img alt="Kaya AI Grand Challenge, Track 02" src="https://img.shields.io/badge/Kaya_AI_Grand_Challenge-Track_02-0b7a53">
</p>

<p align="center">
  <a href="https://bankai.vyse.site">Website</a> •
  <a href="https://bankai-app.vyse.site">Try the app</a> •
  <a href="https://www.youtube.com/watch?v=EsohyGyXmjw">Demo video</a> •
  <a href="#connect-it-to-claude-or-any-mcp-client">MCP server</a> •
  <a href="EVAL_REPORT.md">Eval report</a> •
  <a href="docs/architecture.md">Architecture</a>
</p>

<p align="center"><img alt="Bankai: Amber can hear the site. Now it can see it." src="docs/assets/banner.jpg" width="100%"></p>

Bankai is the step after "delivered" on a data center build. A site engineer points a phone at a generator, or talks through a site walk, and Bankai checks what it sees and hears against the project's current drawing revisions, approved submittals, purchase orders and schedule. Every claim in the answer cites the record it came from. When it can't tell, it says so and hands the call to a person.

It's built for [Kaya](https://www.usekaya.ai)'s Amber agent: Amber calls Bankai over the Model Context Protocol (MCP) and gets structured JSON back. The phone app is one client of the same server. Built for the Kaya AI Grand Challenge, Edition 2 (Track 02, Contextual Intelligence, Students).

## Why it exists

Amber already knows every PO, delivery and drawing on a project. What it can't do is see the site. So a super texts "GEN-1 is set", every system agrees, and nobody notices that drawing E-201 went to rev C two weeks ago and moved GEN-1 to Pad B.

<p align="center"><img alt="The super says GEN-1 is set. Amber hears it but can't see that rev C moved it to Pad B." src="docs/assets/problem-amber-cant-see.png" width="100%"></p>

Bankai is the missing See step in Kaya's chain (Buy, Track, Deliver). Its cited `install_readiness` field is shaped so a delay-risk engine such as Foreman can read it: a fact seen on site beats a tracking feed.

## What it does

Bankai does three jobs on site:

- **Photo check**: reads the nameplate and painted tag, links the unit to its records, and checks identity, spec, substitution, location, drawing revision, completeness and schedule impact
- **Delivery check**: compares a PO line with its delivery tickets and photos, and flags a short shipment
- **Voice note**: turns a spoken note into claims pinned to the second they were said, then proposes record updates that a person approves

<table>
  <tr>
    <td width="33%"><img alt="Flagged: GEN-1 belongs at PAD-B per E-201 rev C" src="docs/assets/app-flagged.gif"></td>
    <td width="33%"><img alt="Needs a person: two units match the plate" src="docs/assets/app-needs-human.gif"></td>
    <td width="33%"><img alt="Voice note becomes a proposed update, then Approve" src="docs/assets/app-voice-note.gif"></td>
  </tr>
  <tr>
    <td align="center"><sub>Right unit, wrong pad, every check cited</sub></td>
    <td align="center"><sub>Not sure is an answer</sub></td>
    <td align="center"><sub>Said out loud, written after a yes</sub></td>
  </tr>
</table>

## How it decides

The AI reads, rules decide, a person approves. No model ever produces a verdict or writes a record.

<p align="center"><img alt="Perceive, link, decide, calibrate, act" src="docs/assets/how-it-decides.png" width="100%"></p>

1. **Perceive**: Gemini 3.8 Flash finds and reads the nameplate. GPT-6.1 Terra, a second model family, reads it again. A field survives only when both agree; otherwise it becomes `unknown`
2. **Link**: tags and model numbers are matched against the project records. When two units tie, the models re-read only the field they differ on
3. **Decide**: seven pure, unit-tested TypeScript rules (identity, spec, substitution, location, revision, completeness, schedule impact) turn readings into a verdict. A value without a citation is dropped before output
4. **Calibrate**: below a confidence of 0.7 the answer is `needs_human`
5. **Act**: Bankai proposes updates. `apply_update` is the only tool that writes, and only with a person's role id on it

The full pipeline, including how voice claims are grounded in the transcript, is in [docs/architecture.md](docs/architecture.md).

## Does it work

Measured with `bankai eval` on 65 labelled scenarios from a cold cache, so every model call was live. The headline numbers are the 34 held-out test cases. Full report: [EVAL_REPORT.md](EVAL_REPORT.md).

| Metric | All test cases (34) | Real photos only (14) |
|---|---|---|
| Wrong answers when it answered | 0 of 26 | 0 of 7 |
| Handed to a person | 8 | 7 |
| Verdict accuracy (status, unit and failing checks all match the answer key) | 97.1% | 92.9% |
| Fabricated records | 0 across all 65 | 0 |

<p align="center"><img alt="Eval results: selective accuracy, verdict accuracy, field accuracy, coverage" src="docs/assets/eval-results.png" width="100%"></p>

Synthetic plates are easier than real ones, which is why the real column stands on its own. On real nameplates Bankai answers about half and hands the rest to a person. The 0.7 threshold is still set by hand: `eval/calibrate.py` refuses to fit until it has 19 answered real cases. Voice notes: 30 synthetic notes, 80.0% status accuracy, 0 fabricated claims, and every miss was a hand-off. [BENCHMARK.md](BENCHMARK.md) compares the seven reader setups we measured and explains why this one won. How the dataset was built: [docs/dataset.md](docs/dataset.md).

## Try it

The hosted demo runs on Project Alpha, a synthetic 12 MW data center. Open [bankai-app.vyse.site](https://bankai-app.vyse.site) on a phone and tap **Try a sample unit**, or upload your own nameplate photo.

### Connect it to Claude or any MCP client

The hosted server speaks MCP over HTTP:

```sh
claude mcp add --transport http bankai https://bankai-api.vyse.site/mcp
```

Then ask Claude something like "Check GEN-1 at PAD-A with the photos in alpha/site". The server also serves the `bankai` skill (`skill://bankai/SKILL.md`), which tells the agent when to use each tool.

### Run it locally

You need [Bun](https://bun.sh) 1.4 or later and [just](https://github.com/casey/just):

```sh
git clone https://github.com/Itz-Agasta/bankai && cd bankai
bun install
just dev
```

`just dev` starts the API on Project Alpha in demo mode and the phone app on port 5173. It prints a Network URL you can open on a phone on the same Wi-Fi; `just dev-phone` serves it over HTTPS so the camera and mic work. Demo mode answers from recorded model responses first, so it runs with no keys and costs nothing. For live reads, put keys in `.env` at the repo root or in `~/.config/bankai/env` (mode 600):

| Variable | For |
|---|---|
| `OPENROUTER_API_KEY` | Primary vision model (Gemini 3.8 Flash on Vertex) and the checker (GPT-6.1 Terra) |
| `GEMINI_API_KEY` | Fallback vision model, used when the primary fails |
| `GROQ_API_KEY` | Voice notes (Whisper). Not needed for photo checks |

`BANKAI_REPLAY=1` forces replay-only mode even with keys set.

Bankai runs from source with Bun. There is no compiled binary yet: the image library (sharp) doesn't load inside `bun build --compile`.

## Use it from an MCP client

Run the stdio server over one project folder ([docs/data-format.md](docs/data-format.md) describes the layout):

```sh
claude mcp add bankai -- bun /path/to/bankai/apps/cli/src/main.ts mcp --project /path/to/project
```

For Claude Desktop, add the same command to `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "bankai": {
      "command": "bun",
      "args": ["/path/to/bankai/apps/cli/src/main.ts", "mcp", "--project", "/path/to/project"]
    }
  }
}
```

The server speaks MCP protocol 2026-07-28 and 2025-11-25. A successful call returns `structuredContent` plus the same JSON as text. Errors are text that starts with `CODE: message`.

| Tool | What it does | Writes? |
|---|---|---|
| `verify_equipment` | Photos of one unit in, cited verdict and proposed updates out | No |
| `check_delivery` | One PO line against its delivery tickets and optional photos | No |
| `process_site_note` | A voice note in, claims with time spans and proposed updates out | No |
| `apply_update` | Approves one proposed update, with a person's role id | Yes, the only one |
| `explain` | Every step behind a verdict, note or update, with model, latency and cost | No |

`verify_equipment` takes photos by path or base64 and an optional location:

```json
{ "photos": [{ "path": "photos/gen3-plate.jpg" }], "location": "PAD-B" }
```

It returns a verdict such as `confirmed` with one citation per check (`equipment_schedule.csv#GEN-3`, `E-201@revC`, `PO-1042#L14`), a confidence score, `install_readiness`, and a proposed `install_status` update. If the client supports prompts, `apply_update` shows the person the change and its evidence before it writes. Every proposal, approval and decline is appended to `<project>/.bankai/audit.jsonl`.

<p align="center"><img alt="One check over MCP, from photo to approved update" src="docs/assets/mcp-sequence.png" width="80%"></p>

## Use it from the command line

The same core runs as a CLI:

```sh
bun apps/cli/src/main.ts verify photo1.jpg photo2.jpg --project data/projects/alpha --location PAD-B
bun apps/cli/src/main.ts note walk-note.m4a --project data/projects/alpha
bun apps/cli/src/main.ts status --project data/projects/alpha
bun apps/cli/src/main.ts eval --set eval --projects data/projects
```

`status` lists open items and pending updates. `eval` writes `eval/out/EVAL_REPORT.md` and exits 1 if any value was made up.

## Models, cost and latency

Every verdict records its models, cost and latency, and `explain` returns them.

| Role | Model | Per read (measured, p50 / p90) |
|---|---|---|
| Primary vision | `google/gemini-3.8-flash` via OpenRouter, served by Vertex | 5.4 s / 9.6 s |
| Fallback vision | `gemini-3.5-flash-lite` on the Gemini API | used only when the primary fails |
| Checker (second family) | `openai/gpt-6.1-terra` via OpenRouter | 7.5 s / 13.5 s |
| Speech | `whisper-large-v3-turbo` on Groq | voice notes only |

A photo check (one to three photos of a unit, read in parallel) takes a median 16.3 s and a p90 22.8 s, wall clock. The 65-case eval cost $0.74, about $0.011 per check. Voice notes cost $0.05 for 30 notes at 4.7 s each. A delivery check without photos makes no model calls and costs nothing.

<p align="center"><img alt="Receipt for one live check: $0.0098 in 8.5 s" src="docs/assets/cost-receipt.png" width="360"></p>

## Privacy

Track 02 rules apply to every input:

- No people in photos or recordings, and no GPS. Bankai strips EXIF, XMP and IPTC metadata before any model sees an image, and CI fails on any eval photo committed with it
- People appear only as role or device ids (`SUPT-01`, `DRV-17`). The schemas reject names, and names the rules recognize in a voice note become `[name]` before the language model reads the transcript, and names the model flags are removed from everything it returns
- Test voice notes use synthetic voices

## Docs

The `docs/` folder explains the rest:

- [Overview](docs/overview.md): what Bankai is, who uses it, what's in and out of scope
- [Architecture](docs/architecture.md): the pipeline stage by stage, entry points, memory and trace
- [Dataset](docs/dataset.md): how Project Alpha, the photos, scenarios and voice notes were built
- [Data format](docs/data-format.md): the six project files, so you can load your own project
- [Web API](docs/web-api.md): the HTTP routes the phone app calls
- [AGENTS.md](AGENTS.md): repo map and working rules for contributors and coding agents

## Development

```sh
just test      # bun test
just types     # tsc -b
just check-ci  # lint, format check and knip, read only (what CI runs)
```

The repo is a Bun workspace: `packages/schemas` (zod schemas), `packages/core` (pipeline, rules, eval), `apps/cli`, `apps/mcp` (MCP server and HTTP API) and `apps/web` (React phone app).

## Team

Team Vyse, B.Tech CSE (3rd year), Institute of Engineering and Management (IEM), Kolkata:

| Name | Role | GitHub |
|---|---|---|
| Rupam Golui | pipeline, harness & MCP server | [@Itz-Agasta](https://github.com/Itz-Agasta) |
| Yashraj Singh | Data, scenarios & evals | [@y4sh-codes](https://github.com/y4sh-codes) |
| Saswata Biswas | Frontend & design | [@s9swata](https://github.com/s9swata) |
| Suchetan Chakraborty | Project data & voice notes | [@ZotacMaster](https://github.com/ZotacMaster) |

<p align="center"><sub>Bankai is the final release in Bleach. It felt right for the step that finally lets Amber see.</sub></p>

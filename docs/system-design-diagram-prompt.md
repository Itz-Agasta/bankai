# System design diagram prompt

A paste-ready prompt for Eraser DiagramGPT, plus a shorter fallback and a talk track for the slide.
The layout follows the reference image: one big system in the centre, clients on the left, models
and data on the right, and a trust strip along the bottom.

## Before you paste

- Put the slide title in the deck, not in the diagram. The prompt reserves the top strip for it.
- The diagram is 16:9. Export at 1920×1080 or larger, then insert it full-bleed on the slide.
- The numbers come from `EVAL_REPORT.md` (`2026-11-29`, held-out test split). If the report changes,
  change the numbers in the prompt before generating.
- DiagramGPT will simplify long prompts. The prompt ends with a priority order so it drops
  decoration before it drops meaning.

---

## The prompt

```text
Create a 16:9 landscape system architecture diagram for "Bankai", an on-site equipment
verification system for data-centre construction. It is for a conference slide and must stay
legible when projected. Draw it left to right.

VISUAL STYLE
- Flat, modern cloud-architecture style: white background, pastel-tinted rounded rectangles,
  thin coloured borders, dashed containers for groups, small line icons, orthogonal connectors
  with small arrowheads.
- Palette:
  client blue #E8F0FE with border #7C9FD6;
  interface lavender #EDE9FE with border #A78BFA;
  core green #E6F4EA with border #7FC98F;
  models pink #FBE7F3 with border #E39ACB;
  data mint #E3F5E8 with border #7FC98F;
  trust amber #FFF4D6 with border #E0A93B;
  text #1F2937; secondary text #5B6573.
- No gradients, drop shadows, 3D, glow, photographic textures, vendor logos, people or faces.
- Rounded corners 12-16px. 24px inner padding. At least 40px between zones.
- Font: Inter or similar sans. Zone titles 18-20px semibold; node titles 15-16px semibold;
  body 13-14px regular. Never below 13px at 1920x1080. All text horizontal, sentence case,
  maximum 7 words per line.
- Use only the labels listed below. Do not add extra nodes, slogans or paragraphs.

THE STORY
Site evidence enters from the left. Four entry points feed one core library. The core perceives
with three model families, links to read-only project records, decides with pure rules, calibrates
confidence, and only proposes updates; a human approves every write. A bottom strip shows trust
and evaluation. The core pipeline must be the visual centre and the largest element.

TOP STRIP
- Leave the top 7% clear for the slide title.
- Under it, centred, a small badge: "AI perceives - rules decide - a human approves".
- Next to it, a small privacy badge: "Role IDs - no EXIF - no GPS".
- No large title inside the diagram. Put a small "Bankai" wordmark bottom-right.

LAYOUT

1) LEFT COLUMN - "ON SITE" (x 2-20%, y 12-86%), light blue, solid border.
   Header icon: hard hat or phone.
   Stacked cards:
   - "Field team" with three role chips: SUPT-01, FE-02, PM-01
   - "Kaya Amber" with caption "MCP client"
   - "Coding agent" with caption "skill + CLI"
   - "Capture" with four chips: "1-6 photos", "Voice note", "Location / door QR", "PO line - ticket"
   - "Phone web app" with caption "React + Vite"; tabs "Walk - Check - Notes - Open";
     small line "Desk view on laptop"
   Arrow from this column to the entry points, labelled "HTTPS multipart - MCP / JSON-RPC - stdio".

2) CENTRE - "BANKAI" (x 23-73%, y 12-86%): one large dashed dark-green container, light green fill.
   2a) "ENTRY POINTS" row across the top, four white cards:
   - "HTTP JSON API" - "Bun.serve - Zod validated"; small mono chips:
     /api/verify, /api/delivery, /api/notes, /api/updates/:id/approve|reject, /api/explain/:id,
     /api/evidence, /api/uploads/:name, /mcp. Caption: "health - project - status".
   - "MCP server" - "5 tools"; chips: verify_equipment, check_delivery, process_site_note,
     apply_update, explain
   - "CLI" - chips: verify, note, status, eval, serve, mcp
   - "Agent skill" - "skills/bankai"

   2b) "CORE PIPELINE - @bankai/core" below, three horizontal lanes. Put the lane name on the
   left edge, then numbered chevrons left to right.

   PHOTO CHECK lane, blue tint:
   1 PERCEIVE - "Gemini 3.8 Flash: find plate, crop, re-read"; "GPT-6.1 Terra: second read";
     "validate rating + serial"; output "unknown or retake".
   2 LINK - "GEN 3 / G-3 / Generator 3 -> GEN-3"; "exact, then OCR distance, one fit".
   3 DECIDE - "7 pure rules"; chips: identity, spec, substitution, location, revision,
     completeness, schedule impact; output "readiness: ready / blocked / unknown".
   4 CALIBRATE - "agreement + link margin + rating coverage"; "threshold 0.70";
     output "confirmed / flagged / needs_human".
   5 ACT - "citation or drop"; "propose update"; "human approves".

   VOICE NOTE lane, purple tint:
   1 TRANSCRIBE - "Whisper large-v3-turbo"; "word timestamps + tag prompt".
   2 EXTRACT - "claims: status, date_change, issue, decision, action_item".
   3 GROUND - "terms spoken in span"; "drop unsupported"; "[name] redaction".
   4 LINK + CHECK - "tag / activity"; "claim checks + 0.70".
   5 ACT - "propose, approve, audit".

   DELIVERY lane, amber tint, shorter:
   1 READ - "PO line + ticket + optional photos".
   2 COMPLETENESS - "components vs ticket - qty".
   3 READINESS - "ready / blocked / unknown".
   4 ACT - "propose, approve, audit".
   Small caption on this lane: "skips link + calibration".
   Footer inside the core: "Pure functions - unit-tested - models never write".

3) TOP RIGHT - "MODEL PROVIDERS" (x 76-98%, y 12-47%), pink, solid border.
   Three stacked cards:
   - "Google Gemini" - "gemini-3.8-flash - vision"; small "gemini-3.5-flash-lite fallback"
   - "OpenRouter" - "openai/gpt-6.1-terra - second family"
   - "Groq" - "whisper-large-v3-turbo - speech"; small "whisper-large-v3 fallback"
   Footer chips: "response cache - replay mode - $0 demo"
   Dashed arrows from the PERCEIVE steps: two labelled "image", one labelled "audio + words".
   Use a dashed line for each fallback model.

4) BOTTOM RIGHT - "DATA & MEMORY" (x 76-98%, y 50-86%), mint, solid border.
   - "Project records - read-only": two-column list of equipment_schedule.csv, drawings.csv,
     purchase_orders.json, submittals.json, schedule.json, deliveries.json, decisions.json,
     actions.json. Caption: "Project Alpha - synthetic 12 MW - Navi Mumbai".
   - "Uploads": "content-hash named - EXIF/XMP/IPTC stripped".
   - "SQLite state": ".bankai/state.db - WAL"; chips: verdicts, notes, updates, trace.
   - "Audit": "audit.jsonl - append-only".
   - "Replay cache": "data/replay - no keys - $0".
   Arrows: double arrow from core to records labelled "read-only"; solid arrow from ACT to SQLite
   labelled "verdict - note - update - trace"; solid arrow from ACT to audit labelled "every decision".

5) BOTTOM STRIP - "TRUST & PROOF" (x 2-98%, y 89-97%), amber, four cards in one row:
   - "Citation or drop" - "uncited value is removed".
   - "Explain" - "input hash - model - latency - cost".
   - "Eval" - "65 scenarios - 466 fields - 30 notes";
     "97.1% verdict - 100% selective"; "76.5% coverage - 0 fabricated";
     tiny caption "held-out test - 2026-11-29".
   - "CI gates" - "lint - format - types - tests - validate-data - validate-eval - eval-fake - strip-exif".
   Small fifth chip if there is room: "Run modes: live keys - replay demo - eval fake".

CONNECTIONS
- Left to centre: main path "HTTPS multipart" from the phone; "MCP / JSON-RPC" from Amber;
  "stdio" from the coding agent.
- Centre to models: dashed "perceive" arrows.
- Centre to data: solid "read" arrow into records; solid "write" arrow from ACT to SQLite/audit.
- Human gate: put a small locked badge "HUMAN APPROVAL" on the ACT step, with caption
  "apply_update - role ID only". Draw a thin dashed arrow back to the phone labelled
  "approve as SUPT-01".
- One accent arrow in dark green for the happy path, grey for secondary, dashed for fallback/replay.
- Keep every arrow orthogonal. Do not cross lines through text. Label every arrow with 1-3 words.

PRIORITY IF THE TOOL MUST SIMPLIFY
Keep, in this order: the three lanes and their numbered stages; the four entry points; the three
model providers; the data cards; the bottom strip. Never remove the five MCP tool names, the seven
rule names, or the three model providers. Shorten captions before removing a node.

DO NOT INCLUDE
No vector database, RAG, Kubernetes, microservices, message queue, blockchain or cloud vendor logos.
No real people, faces, names, GPS or device identity. No metrics beyond the ones above.
```

---

## Shorter fallback prompt

Use this if the full prompt comes back crowded or garbled. It keeps the structure and drops captions.

```text
Draw a 16:9 pastel architecture diagram for Bankai, an on-site equipment verification system.
Four columns, left to right:
1. On site: phone web app (React + Vite), Kaya Amber MCP client, coding agent / CLI, and capture
   inputs (1-6 photos, voice note, location, PO line).
2. Entry points: HTTP JSON API (Bun.serve, Zod), MCP server with 5 tools (verify_equipment,
   check_delivery, process_site_note, apply_update, explain), CLI, agent skill.
3. Core pipeline, three lanes:
   Photo: perceive (Gemini + GPT second read) -> link -> 7 rules -> calibrate 0.70 -> act.
   Voice: Whisper -> extract claims -> ground + redact names -> link/check -> act.
   Delivery: PO + ticket + photos -> completeness -> readiness -> act.
4. Models and data: Gemini, OpenRouter, Groq; read-only project records, content-hash uploads,
   SQLite state + trace, append-only audit, replay cache.
Bottom strip: citation or drop, explain trace, eval (97.1% verdict, 0 fabricated), CI gates.
Style: rounded pastel boxes, dashed group containers, orthogonal arrows, short labels, 14px minimum,
white space, no logos, no people, no 3D. Put the principle "AI perceives, rules decide, a human
approves" in a small badge at the top.
```

---

## Talk track

### 30 seconds

> Bankai is what happens after equipment reaches the site gate. A superintendent photographs a
> nameplate or speaks a walk note. Bankai reads it with three model families, links it to the
> project's purchase orders, submittals, current drawings and schedule, and applies seven pure
> rules. It returns a verdict with a citation for every claim, or says it needs a human. It never
> writes: it proposes, and a person approves. Everything is traced and scored.

### Pointing sequence

1. **Left** - "Three kinds of input, one phone app: photos, voice, and the location or PO line that
   gives them meaning."
2. **Entry points** - "One core, four ways in: HTTP for the phone, MCP for Amber, the CLI for
   engineers, and a skill for coding agents."
3. **Photo lane** - "Two independent vision families read the plate. Agreement is trusted;
   disagreement becomes unknown or a retake request, never a guess. The tag is normalised and
   matched, seven rules decide, confidence at 0.70 decides whether we dare answer, and every
   uncited value is dropped."
4. **Voice lane** - "Whisper gives word timestamps, the model extracts typed claims, grounding
   checks the words were actually spoken in that span, names become [name], and the result is a
   proposal, not a write."
5. **Delivery lane** - "A shortcut: PO line, ticket and optional photos go straight to completeness
   and readiness; no linking or calibration."
6. **Right** - "Structured exports, not PDFs. Uploads are content-hash named and stripped of EXIF.
   SQLite holds verdicts, notes, updates and the step trace; audit is append-only JSONL; replay
   lets the demo run with no keys and no cost."
7. **Bottom** - "The trust layer: citation or drop, explain, eval, CI. On the held-out split:
   97.1% verdict accuracy, 100% selective accuracy, 76.5% coverage, zero fabricated records."

### If someone asks the hard questions

- **Why rules instead of an LLM verdict?** The rules are deterministic, unit-tested and auditable.
  Models only perceive; they never decide and never write.
- **Why no vector database or RAG?** The project data is already structured. Exact keys plus
  OCR-aware distance are more precise than embeddings, and they keep citations exact.
- **What is not solved?** Field accuracy on real photos is lower than on synthetic plates (67% vs
  about 90% on the held-out split). The 0.70 threshold is still hand-set because calibration has
  not met its 5% risk target. Voice extraction is not stable from run to run.

---

## After generating

- Check that every label is horizontal and at least 13px at 1920 width. If not, delete captions or
  split the diagram into two slides rather than shrinking text.
- Check that arrows do not cross text and that the three lanes read left to right.
- Fix any invented tool, file, model or number. The exact names are in this file.
- If DiagramGPT adds a title, remove it and use the slide title instead.
- Keep the exported PNG/SVG next to the deck; do not re-export from a screenshot.

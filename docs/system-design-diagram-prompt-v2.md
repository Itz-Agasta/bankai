# System design diagram prompt v2

A refined prompt for Eraser DiagramGPT. This version is deliberately less detailed than
`system-design-diagram-prompt.md`: it keeps the most important things large, the average-important
things small, and drops the rest.

## What I found in the current HTML

Rendered at 1920×1080, `Bankai system architecture.html` has:

- **80 elements and 10 connectors.** The connectors are only cross-zone lines. There are no arrows
  between the stages inside a lane, so the pipeline is implied by position rather than drawn.
- **Only 3 icons:** `smartphone`, `cpu`, `lock`. Everything else is text.
- **Three repeated `ACT` boxes**, one per lane, instead of one shared human-approval gate.
- **Entry cards are 215×215** for three or four lines of content, while lane cards are 150×190 with
  five or six lines of 11px text. The space is allocated backwards.
- **No arrow labels.** The reader cannot tell a read from a write, a model call from a fallback.
- **Shadows on every card.** The reference is flat pastel; the shadows add weight without meaning.
- **Long crossing lines** for the model calls, the read-only records arrow, the SQLite/audit arrows,
  and the approval loop.
- **11px chips and body text** at 1920 width. When the image is scaled onto a 16:9 slide, that is
  roughly 7–8px on screen — too small for a room.

The v2 layout below reduces the diagram to about 35 cards, adds one icon per card, makes the flow
explicit, and gives the three lanes a single shared `ACT` column.

---

## The prompt

```text
Create a 16:9 landscape system architecture diagram for "Bankai", an on-site equipment
verification system for data-centre construction. This is a slide, not a poster: simplify until
it is legible from the back of a room. Use the reference architecture style: pastel zones, dashed
group containers, rounded cards, one line icon per card, flat fills, orthogonal labelled arrows.

CANVAS
1920x1080. White background. 48px outer margin. Leave the top 8% clear for the slide title.
Flat: no shadows, gradients, 3D, glow, or photographic textures.

STYLE
- Palette: on-site blue #E8F0FE with border #7C9FD6; Bankai green #E6F4EA with border #4F9D69;
  models pink #FBE7F3 with border #D982B5; data mint #E3F5E8 with border #5FAE76;
  trust amber #FFF4D6 with border #D9A441.
- Lane tints: photo #EAF3FF, voice #F3EAFE, delivery #FFF3E0.
- Text #1F2937; secondary text #5B6573.
- Rounded corners 12-16px. 20px inner padding. At least 36px between zones.
- Font Inter or similar. Zone title 30px semibold; lane title 20px semibold; card title 19px
  semibold; body 17px regular; caption 15px regular. Never below 15px at 1920x1080.
- Maximum 2 lines of body per card (3 for the records card). Maximum 6 words per line.
  Sentence case. All text horizontal. No paragraphs.
- One simple line icon per card, 32px, monochrome, inside a tinted rounded square.
  Never use emoji. Icons: users, smartphone, bot, camera, mic, map-pin, file-text, globe, plug,
  terminal, book-open, tag, scale, gauge, file-check, list, target, message-square, truck,
  package, clipboard-check, lock, send, sparkles, network, audio-waveform, database, image,
  hard-drive, shield, play, filter, search, bar-chart, git-branch.

CONTENT HIERARCHY
Show only three levels:
P0, large and unmissable: the three lanes and their stages; the shared ACT and human gate; the
four entry points; the three model providers; project records and state; the trust strip.
P1, small captions: model ids; the six record types; the eval headline; trace; replay.
P2, omit: route lists, tool-by-tool lists, fallback model lines, file names, CI command lists,
"WAL", "XMP/IPTC", "content-hash", "Desk view", and the seven rule names one by one.
If the tool must simplify, drop P2 first, then P1. Never drop P0.

LAYOUT

LEFT - "ON SITE" (x 2-20%, y 12-86%), blue, solid border, title icon smartphone.
Three cards, stacked with 18px gaps:
- "Field team", users icon, caption "SUPT-01 - FE-02 - PM-01" on one line.
- "Phone app", smartphone icon, caption "React + Vite"; a row of four input chips with icons:
  "Photos" (camera), "Voice" (mic), "Location" (map-pin), "PO line" (file-text).
- "Kaya Amber", bot icon, caption "MCP client".
Arrows: Field team -> Phone app. Phone app -> HTTP API, label "HTTPS". Kaya Amber -> MCP server,
label "MCP". Do not draw a separate "Coding agent" card; it lives in the entry strip.

CENTRE - "BANKAI" (x 23-73%, y 12-86%), dashed green container, title icon cpu.
A. ENTRY STRIP across the top, four compact cards, about 90px tall:
- "HTTP API", globe icon, caption "phone app"
- "MCP server", plug icon, caption "Amber - 5 tools"
- "CLI", terminal icon, caption "engineers"
- "Agent skill", book-open icon, caption "agents"
Under the strip, one thin mono line: "verify - delivery - note - approve - explain".
Do not list routes or all five tool names.

B. THREE LANES below, each a tinted rounded container with a title chip and icon:
PHOTO lane, camera icon, four stages plus an output:
1 "Perceive", camera icon, "2 vision models" / "agree or retake"
2 "Link", tag icon, "tag + OCR" / "one unit"
3 "Decide", scale icon, "7 rules" / "readiness"
4 "Calibrate", gauge icon, "0.70" / "confirmed / flagged / human"
-> "Verdict", file-check icon.

VOICE lane, mic icon, three stages plus an output:
1 "Transcribe", mic icon, "Whisper" / "timestamps"
2 "Extract", list icon, "typed claims"
3 "Ground", target icon, "spoken proof" / "redact names"
-> "Claims", message-square icon.

DELIVERY lane, truck icon, two stages plus an output:
1 "Read", truck icon, "PO + ticket"
2 "Complete", package icon, "parts vs ticket"
-> "Readiness", clipboard-check icon.

C. SHARED ACT COLUMN on the right of the lanes, spanning all three lane heights:
One card, lock icon, title "ACT". Body: "Cite or drop - propose update - human approves".
This is the only write path. Do not repeat ACT inside each lane.

D. Small footer under the lanes: "Pure rules - models never write" (one line).

RIGHT TOP - "MODEL PROVIDERS" (x 76-98%, y 12-47%), pink, solid border, title icon sparkles.
Three cards:
- "Gemini", sparkles icon, "vision", caption "gemini-3.8-flash"
- "OpenRouter", network icon, "second read", caption "gpt-6.1-terra"
- "Groq", audio-waveform icon, "speech", caption "whisper-v3-turbo"
Small footer badge: "cache - replay - fallbacks".
Dashed arrows: Photo Perceive -> Gemini and OpenRouter, label "image"; Voice Transcribe -> Groq,
label "audio"; Voice Extract -> Gemini, label "words". Route them in the gutter, never through
a card. Use a dashed line for fallbacks.

RIGHT BOTTOM - "DATA & MEMORY" (x 76-98%, y 50-86%), mint, solid border, title icon database.
Four compact cards:
- "Project records", database icon, "read-only"; one line "equipment - drawings - POs -
  submittals - schedule - deliveries".
- "Uploads", image icon, "no EXIF".
- "State", hard-drive icon, "SQLite - verdicts - notes - trace".
- "Audit", shield icon, "append-only".
Small badge: "Replay cache - $0 demo".
Arrows: Project records -> core Link/Decide, dashed, label "read-only". ACT -> human gate -> State,
solid, label "verdict - note - update". Gate -> Audit, solid, label "decision log".
If the upload arrow stays clean, HTTP API -> Uploads, dashed, label "store"; otherwise put
"from HTTP" in the Uploads caption.

BOTTOM STRIP - "TRUST & PROOF" (x 2-98%, y 89-97%), amber, one row of four compact cards:
- "Citation or drop", filter icon, "no citation -> removed"
- "Explain", search icon, "every step traced"
- "Eval", bar-chart icon, "97.1% verdict - 0 fabricated"; tiny caption "held-out test"
- "CI", git-branch icon, "lint - types - tests - eval"
Do not list coverage, selective accuracy, field counts, dates or every CI command.

FLOW
- Left to centre: Phone app -> HTTP API; Amber -> MCP server.
- Entry strip to lanes: one short arrow down to a junction, then three arrows to the first card
  of each lane, labelled "photos", "audio", "PO". Do not draw twelve entry-to-lane arrows.
- Inside each lane: solid right arrows between adjacent stages, with small numbered chips 1-4.
- Lane outputs -> ACT: three arrows converging, labelled "verdict", "claims", "readiness".
- ACT -> a small diamond "HUMAN APPROVAL" with lock icon and caption "role ID only".
  Then the diamond -> State and -> Audit. This gate is the only write path.
- Approval loop: dashed line from the diamond to the Phone app, routed below the lanes and above
  the trust strip, labelled "approve / reject". Keep it in the gutter; never cross a card.
- State -> Explain: dashed line labelled "trace" if it stays clean; otherwise put "reads trace"
  in the Explain card.
- One dark-green accent arrow for the happy path; grey for secondary; dashed for read, model and
  replay; amber for the human gate.
- Label every arrow with 1-3 words. Keep lines orthogonal. Never draw a line through text.

PRIORITY IF THE TOOL MUST SIMPLIFY
Keep, in this order: three lanes and stages; shared ACT + human gate; four entry points; three
model providers; records + state + audit; trust strip. Drop P2, then P1. Never drop the human gate
or the three lanes.

DO NOT INCLUDE
No vector database, RAG, Kubernetes, microservices, queue, blockchain, cloud vendor logos, people,
faces, names, GPS or device identity. No invented metrics. No shadows, gradients or 3D.
```

---

## Shorter fallback prompt

```text
Draw a clean 16:9 pastel system architecture for Bankai, an on-site equipment verification system.
Left: field team + phone app + Kaya Amber MCP client, with photos, voice, location and PO inputs.
Centre: one dashed Bankai container with four entry points (HTTP API, MCP server, CLI, agent skill)
and three swimlanes. Photo lane: perceive -> link -> decide -> calibrate -> verdict. Voice lane:
transcribe -> extract -> ground -> claims. Delivery lane: read -> complete -> readiness. All three
feed one shared ACT column: cite or drop, propose update, human approves. Right: Gemini, OpenRouter
and Groq as model providers; project records, uploads, SQLite state and audit as data. Bottom:
citation or drop, explain, eval 97.1% verdict / 0 fabricated, CI. Show a human-approval gate between
ACT and the data stores, with a dashed approve/reject loop back to the phone. One icon per card,
labelled orthogonal arrows, 17px minimum body text, flat fills, no shadows, no logos, no people.
```

---

## Nine changes from v1

1. **One shared `ACT` column** instead of three repeated ACT boxes. It shows convergence and gives
   the human-approval gate a single home.
2. **Entry strip is 90px tall**, not 215px. The saved vertical space goes to the lanes.
3. **Every card has one icon** in a tinted square. The current file has three icons total.
4. **Arrows between stages** and numbered step chips. The current file has no intra-lane connectors.
5. **Every arrow is labelled** and routed in gutters. No read/write ambiguity.
6. **A visible human-approval diamond** between ACT and State/Audit, with a dashed loop to the phone.
7. **P0/P1/P2 content tiers.** The 7 rule names, route lists, tool lists, fallbacks and file names
   move to the talk track.
8. **Bigger type, fewer words.** 17px body, 2 lines per card, instead of 11px and 5–6 lines.
9. **Flat fills.** No shadows; the reference is flat pastel with thin borders.

---

## Talk track for the simplified slide

1. **Left** — "Two kinds of input: people on site and the Amber agent. The phone captures photos,
   voice, location and the PO line."
2. **Entry strip** — "One core, four ways in: HTTP for the phone, MCP for Amber, CLI for engineers,
   a skill for coding agents."
3. **Photo lane** — "Two vision families read the plate. Agreement is trusted; disagreement becomes
   unknown or a retake. Link to the records, apply seven pure rules, calibrate confidence, and emit
   a cited verdict."
4. **Voice lane** — "Whisper with timestamps, typed claims, then grounding: the words must have been
   spoken in that span. Names become [name]."
5. **Delivery lane** — "A shortcut: PO line plus ticket plus photos, completeness and readiness."
6. **Shared ACT** — "Every lane ends here. Citation or drop, propose an update, and stop at a human.
   The diamond is the only write path; `apply_update` takes a role ID."
7. **Right** — "Three model families, structured records, content-free uploads, SQLite state,
   append-only audit, replay for a zero-cost demo."
8. **Bottom** — "The proof: uncited values are dropped, every step is traced, and the held-out test
   shows 97.1% verdict accuracy with zero fabricated records."

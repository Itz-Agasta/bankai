# Data format

The exact shape of every file Bankai reads. CI rejects anything that does not match. Check locally before you push:

```bash
just validate-data data/projects/alpha   # project files
just validate-eval                       # labels, scenarios, photos
```

## Project files

One folder per project under `data/projects/<name>/`. Six files are required; `decisions.json` and `actions.json` are optional. Empty starters live in `data/templates/`. A small complete example is `data/fixtures/mini/`.

Write tags, locations and drawing numbers in upper case with a hyphen: `GEN-3`, `PAD-B`, `E-201`.

### `equipment_schedule.csv`

One row per tag per drawing revision. Keep the old row when a revision moves a unit: that is how the superseded revision check works.

| Column | Example | Notes |
|---|---|---|
| `tag` | `GEN-3` | |
| `type` | `generator` | |
| `location` | `PAD-B` | Designed location on that revision |
| `manufacturer` | `Cummins` | |
| `model` | `C2000D6` | |
| `voltage` | `415` | Text, so `415/240` is fine |
| `kva` | `2000` | Number, or empty |
| `kw` | | Number, or empty |
| `phase` | `3` | Number |
| `frequency` | `50` | Number |
| `drawing` | `E-201` | Must exist in `drawings.csv` |
| `revision` | `C` | Must exist in `drawings.csv` for that drawing |

Only one row per tag may sit on the current revision of its drawing.

### `drawings.csv`

| Column | Example | Notes |
|---|---|---|
| `drawing` | `E-201` | |
| `revision` | `B` | |
| `issued` | `2026-08-10` | `YYYY-MM-DD` |
| `superseded_by` | `C` | Empty on the current revision |
| `superseded_on` | `2026-10-02` | Empty on the current revision |

Each drawing has exactly one current revision. `superseded_by` and `superseded_on` are both filled or both empty, and `superseded_by` must name another revision of the same drawing.

### JSON files

Each is a JSON array of rows.

`purchase_orders.json`, one row per PO line:

```json
{ "po": "PO-1042", "line": 14, "tag": "GEN-3", "manufacturer": "Cummins", "model": "C2000D6",
  "voltage": "415", "kva": 2000, "kw": null, "components": ["generator", "controls cabinet", "day tank"], "qty": 1 }
```

`submittals.json`, one row per tag (a submittal covering two tags is two rows with the same `id`). `status` is `approved`, `approved_as_noted`, `rejected` or `pending`:

```json
{ "id": "SUB-07", "tag": "GEN-3", "manufacturer": "Cummins", "model": "C2000D6", "status": "approved", "deviations": [] }
```

`schedule.json`, one row per activity. Durations are in days and must satisfy low <= likely <= high. `tag` is set on the activity a site event drives (setting the unit); later activities link through `predecessors`:

```json
{ "id": "A10", "name": "Set GEN-3", "tag": "GEN-3", "duration_days": 2, "duration_low_days": 1,
  "duration_high_days": 3, "predecessors": [], "milestone": false }
```

Optional `delay_days` (default 0) records days an activity's start is already pushed back. Schedule impact counts it.

`decisions.json` (optional), one row per site decision. `decided_by_role` is a role ID, never a name:

```json
{ "id": "D-1", "text": "Use the alternate cable route", "tag": "GEN-3", "activity": "A20",
  "decided_by_role": "PM-01", "date": "2026-11-20" }
```

`actions.json` (optional), one row per action item. `owner_role` is a role ID or null:

```json
{ "id": "AI-1", "text": "Confirm cable delivery", "owner_role": "ELEC-02", "tag": null,
  "activity": "A30", "due": "2026-11-21" }
```

A missing `decisions.json` or `actions.json` means no rows. `tag`, `activity`, `decided_by_role` and `date` (or `due`) may be null.

`deliveries.json`, one row per ticket line. `driver_id` is a role ID like `DRV-17`, never a name:

```json
{ "ticket": "DT-88", "line": 1, "po": "PO-1042", "tag": "GEN-3", "item": "generator", "qty": 1, "driver_id": "DRV-17" }
```

## Photos

`eval/photos/`, JPEG or PNG only. No people, no faces, no screens with names. Run `just strip-exif eval/photos` before every commit; it rewrites only photos that still carry EXIF, XMP or IPTC. CI fails on any photo with that metadata. Name files `<tag or unit>-<view>.<jpg|jpeg|png>`, lower case, for example `gen-3-plate-front.jpg`. The prefix sets the tier the report scores a photo under: `syn-` for a generated image (`syn-gpt-` names gpt-image-2 and `syn-nb-` Nano Banana 2 as the generator, any other `syn-` name reports generator `unknown`), `prop-` for a photographed print, anything else is a real photo.

## Photo labels

`eval/labels/<photo name without extension>.json`, one per photo. Template: `eval/labels/_template.json`.

| Key | Meaning |
|---|---|
| `photo` | File name inside `eval/photos/`, no folders |
| `equipment_type` | `generator`, `transformer`, `panel`, `ups`, `ahu`, `chiller`, `pump`, … |
| `fields` | Any of `manufacturer`, `model`, `serial`, `tag`, `voltage`, `kva`, `kw`, `phase`, `frequency`, as printed. Ratings (`voltage`, `kva`, `kw`, `phase`, `frequency`) are the number only: no unit and no thousands comma (`415`, `415/240`, `1500` for a plate printed `1,500 kVA`). `just validate-eval` rejects `415 V` and `1,500`. Use `"unreadable"` when you cannot read it. Leave a field out when it is not on the plate. |
| `hard` | `true` for the deliberate glare, shadow or blur shot |
| `people_checked` | Must be `true`: you checked the photo has no people |
| `split` | `calibration` or `test`. Every photo of one unit sits in the same split; `just validate-eval` rejects a scenario whose photos are labelled with another split |

Never guess a value. `"unreadable"` is a correct label. A whole-unit shot with no legible plate may have `fields: {}`: the photo is still part of the set, but nothing in it is being asserted.

## Scenarios

`eval/scenarios/<id>.json`, one exam question each. Template: `eval/scenarios/_template.json`.

| Key | Meaning |
|---|---|
| `id` | Same as the file name, for example `s001-gen3-wrong-pad` |
| `project` | Folder name under `data/projects/` |
| `photos` | One or more file names inside `eval/photos/` |
| `location` | Where the engineer says the unit is, or `null` |
| `expected.status` | `confirmed`, `flagged` or `needs_human` |
| `expected.subject_tag` | The tag Bankai should identify, or `null` |
| `expected.failing_checks` | Any of `identity`, `spec`, `substitution`, `location`, `revision`, `completeness`, `schedule_impact` |
| `expected.candidates` | Optional: tags Bankai should list when it cannot pick one |
| `kind` | `correct`, `wrong_location`, `superseded_revision`, `spec_mismatch`, `partial_shipment`, `unapproved_substitution`, `unreadable`, `not_in_project` |
| `split` | `calibration` or `test`, the same split as its photos' unit |
| `observed_components` | Optional: the PO components seen on site, for example `["generator", "day tank"]`. Leave it out when nobody checked; the completeness check then reports unknown |

## Voice notes

Synthetic voices only (Track 02). Use the `generate-voice-note` skill. Three files share one id, for example `n004-tx1-delivered`:

- `eval/voice/<id>.txt`: the script the TTS voice reads, at most 200 characters. The eval checks claims against this text, so a claim naming something the script never says counts as fabricated.
- `eval/audio/<id>.wav`: the audio, made with `bun packages/core/scripts/tts.ts`.
- `eval/voice/<id>.json`: the expected answer.

| Key | Meaning |
|---|---|
| `id` | Same as the file name |
| `project` | Folder name under `data/projects/` |
| `audio` | File name inside `eval/audio/`, no folders |
| `voice` | Optional TTS voice that read the script; the generator records it so a voice edit re-records the audio |
| `expected.status` | `confirmed`, `flagged` (a claim conflicts with the records) or `needs_human` (an unknown tag, a calendar date with no day count, a unit that was not named) |
| `expected.claims` | One entry per fact: `type` (`status`, `date_change`, `issue`, `decision`, `action_item`), optional `tag`, optional `activity` id, optional `value` whose content words the proposed update’s `new` text must contain; without an update, the claim text must contain them. A positive value does not match a negated claim. Examples: `set at PAD-B`, `controls cabinet damaged`, `not set at PAD-C`, `3` |

Name people only by role ID (`ELEC-02`). A made-up first name is allowed only to test that Bankai removes it.

The Alpha set is generated from `packages/core/scripts/voice-notes/catalogue.ts`: `just voice-notes-dry` validates it without calling a model, and `just voice-notes` writes the `.txt`, `.json` and missing or changed `.wav` files. Hand-write a one-off note only outside that set.

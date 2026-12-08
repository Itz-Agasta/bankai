# Bankai design system

The look of every Bankai screen: the phone app, the desktop evidence view and the landing page (its own section below). Read this before you write or change UI. If something here and a screen disagree, this file wins; change it here first.

Direction: **native and quiet**. It should feel like a well-made iPhone app (think a premium wallet app), not a website: one big hero card, filled grouped lists, a floating tab bar, large titles, soft tints. The people who use it are site engineers on a phone and developers judging it on a laptop. Both want the verdict and its evidence fast.

## Principles

1. **The verdict is the interface.** Every result leads with the unit as a large title, then a hero card with one plain sentence ("Location doesn't match"), then the checks, then the evidence.
2. **Every claim shows its source.** Each check row shows how many records it cites; tapping it opens those records. A check with no citation says so and is never counted as a pass.
3. **Unknown never looks like a pass.** A check that was not judged gets a dashed hollow circle and "Not judged". Never a check mark, never green.
4. **Greys carry structure, colour carries state.** See Colour.
5. **Never invent a value.** Show what the API returned. If a field is missing, leave it out or say it is missing.
6. **Quiet when fine, loud only when not.** No "Live" indicators. A banner appears only when offline or in replay mode.
7. **One motion at a time, and only to show what changed.**

## Themes

Light and dark both ship and follow the system setting. There is no in-app toggle (Apple's guidance: respect the system choice).

- Light is the default in CSS (`:root`); dark comes from `prefers-color-scheme: dark`.
- `.dark` pins a region dark in either theme. Use it for the **verdict hero card**, the **tab bar**, the **status banner** and **walk mode** (a camera view). In light mode this gives the dark-card-on-light-page blend; in dark mode those surfaces sit one step above the canvas.
- Components use semantic tokens only. No hex values in components (the one exception is the white box drawn over a photo).

## Colour

| Token | Light | Dark | Use |
|---|---|---|---|
| `canvas` | `#F2F3F5` | `#0A0B0D` | Page background |
| `surface` | `#FFFFFF` | `#141518` | Grouped lists, cards, sheets content |
| `raised` | `#FFFFFF` | `#16171A` | Hero card (inside `.dark`) |
| `well` | black 5% | white 7% | Round action buttons, segmented controls, pressed rows, chips |
| `line` | black 7% | white 6% | Row dividers inside a group (inset past the icon) |
| `ink` | `#0B0C0E` | `#EDEEF0` | Titles, primary text, primary button fill |
| `ink-2` | `#2B2F36` | `#D0D6E0` | Secondary text, section labels |
| `muted` | `#535A64` | `#8A8F98` | Reasons, descriptions |
| `faint` | `#6B727C` | `#6E737B` | Captions, counts, timestamps. Never body copy |
| `on-ink` | white | `#0A0B0D` | Text on the primary button |

State colours appear only on icons, the status word, and as **soft tints** behind icon tiles (`color-mix` at 14 to 15%). Row text stays neutral.

| Token | Light | Dark | Means |
|---|---|---|---|
| `pass` | `#1A7F37` | `#3FB950` | Check passed, ready |
| `flag` | `#9A6700` | `#E5A73A` | Verdict flagged, check failed but fixable |
| `block` | `#CF222E` | `#F0645A` | Install blocked, recording, errors |
| needs a person | `ink` on `well` | | Hand-off. Neutral on purpose: it is not a failure |

Rules:

- No brand accent. The primary action is the solid `ink` pill.
- Colour never works alone; it always comes with an icon and a word.
- No gradients on buttons or cards, no drop shadows on cards. Depth comes from surface steps and the dark hero.
- Body text at least 4.5:1 in both themes.

## Type

- **Geist** (Vercel's typeface, from the `geist` npm package, bundled) for all UI text. Weights 400, 500, 600. Never 700.
- **Geist Mono** only for values from the record: equipment tags, citation refs (`PO-1003#L3`, `M-301 rev B`), locations, timestamps, confidence, values inside evidence panels.
- Sentence case. No all-caps labels, no eyebrows.
- Tracking tightens as size grows; body stays at 0.

| Role | Size / line height | Weight | Tracking |
|---|---|---|---|
| Large title (unit, screen) | 34 / 1.1 | 600 | -0.025em |
| Hero headline | 24 / 1.25 | 600 | -0.02em |
| Sheet / card title | 18 | 600 | -0.01em |
| Row title, body | 16 / 1.35 | 400 | 0 |
| Section label | 15 | 500 | 0 |
| Reason, secondary | 13 to 14 / 1.45 | 400 | 0 |
| Caption, tab label | 10 to 12 | 400 to 500 | 0 |

Inputs are 16px minimum so iOS never zooms.

## Shape and space

- 4px base. Screen padding 16px. Gap between groups 12px; section labels sit 16px above their group.
- Radii: 8 chips, 14 photo tiles, 18 grouped lists and panels, 22 cards (hero, update card), 24 sheet top, full for buttons, tiles and the tab bar.
- Rows are at least 64px tall with a 40px round icon tile. Touch targets at least 44px.
- Respect safe areas: `viewport-fit=cover` and `env(safe-area-inset-*)` on the page top, the tab bar, sheets and walk mode.

## Components

- **Large title header**: optional round back button (40px, `surface`), optional meta on the right, then the 34px title.
- **Verdict hero card** (`.dark`, `raised`, 22px radius): small tinted status tile, status word in its colour, `91% sure` on the right; headline; one-line reason; candidates as chips when the unit is ambiguous; a divider; a row of round action buttons (52px, `well`) with labels: Evidence (only when a check failed or was not judged), Retake or New check, Add note, JSON.
- **Grouped check list** (`surface`, 18px radius): failing first, then passes, then not judged. Row: 40px tinted icon tile, check name, reason in plain words (server codes are mapped to sentences), citation count and chevron on the right. Tap opens the check sheet.
- **Install readiness**: its own one-row group, status on the right in its colour.
- **Check sheet**: bottom sheet on `canvas`, drag handle, the check's tile, name and reason, then one evidence panel per citation, documents first and photos last.
- **Evidence panel**: kind label and mono ref above a `surface` group of key/value rows. Records longer than 6 rows fold behind "Show all N". Photo citations show the image with the cited box drawn on it. A superseded or missing record says so.
- **Proposed update card** (`surface`, 22px): field, old value struck through, arrow, new value, where it came from ("said at 0:02"), confidence, an iOS segmented control for the role (`SUPT-01`, `PM-01`), then Reject (outline pill) and Approve (solid pill). After a decision the card shows "Approved by SUPT-01" in place.
- **Tab bar**: floating pill, `.dark`, translucent with blur, 62px tall, inset 20px: Walk, Check, Notes, Open (badge with the count of open items and updates). Active tab gets a `well` capsule and a heavier icon. Hidden on desk.
- **Photo check**: three guided slots side by side (Nameplate, Whole unit, Painted tag) with icons; a filled slot shows the photo, its label and a remove button. A "More" tile appears once the named slots are full or extras exist (up to 6). Tapping a slot opens a camera-or-library sheet like a chat app's attach sheet (Take photo forces the rear camera; Choose from library can pick several, and only the tapped slot gets a label). Photos are redrawn one at a time to JPEG up to 2560px before upload (stays under the request limit, drops EXIF/GPS).
- **Samples**: a "Try a sample unit" row under Location on Check and a "Try a sample note" row on Voice note, for people who are not on a site. Each opens a bottom sheet like the add-photo sheet: a unit row has a 40px thumbnail, tag and location in mono; a note row has an icon and the sentence that was said; both end with a one-line "what it shows". The row is disabled while a sample loads or a check or note is running. A unit fills the photo slots and location and waits for Check; a note sends at once. Sample files are uploaded untouched so they match the recorded runs.
- **Photo viewer**: tap any photo to see it full screen with the cited box; tap, X or `Esc` closes.
- **Location picker**: bottom sheet with a 48px search field and a grouped list of locations, a check on the current one.
- **Status banner**: thin `.dark` bar at the top, only when offline or replay.
- **Walk mode**: full-bleed camera, corner guides, glass location chip, hold button (88px ring fills while held), recording dot, timer and waveform, tab bar below.
- **Desk** (laptop): two panes, each with its own scroll. Left (300px): Bankai and project, a filter box, and the queue grouped as Flagged, Needs a person and To approve, each with a count. Right: one reading column (up to 760px) with the title, the hero (photo as a thumbnail inside it, actions as compact pills) and the checks. Clicking a check expands its evidence inline under the row, one at a time; the first failing or unjudged check starts open. From 1280px the verdict fills the whole right area, and evidence lives in an **inspector**: clicking a check slides in a 440px full-height panel from the right edge (header with the check, a close button, its own scroll); the content narrows to make room. Clicking the same check again, the close button or `Esc` closes it. Nothing opens until asked. The selected row is highlighted. No third column, no status indicator. Below 768px the desk becomes one pane: the queue, then the detail full screen with a "Queue" back button.

Icons: Lucide, stroke 1.7 to 2.2, 16 to 22px. No emoji.

## Motion and touch

- Controls show `cursor: pointer` from the global stylesheet; disabled ones show `not-allowed`.
- Press feedback on pointer-down: `.press` scales to 0.97 in 120ms ease-out. Hover styles only behind `(hover: hover)`.
- No tap highlight, `touch-action: manipulation` on controls, `user-select: none` on controls only, `overscroll-behavior: none` on the page and `contain` in sheets.
- Hold-to-talk vibrates 10ms on press and release; copy JSON and a finished check vibrate once.
- When a verdict arrives the check rows resolve top to bottom about 40ms apart. That is the only automatic motion.
- Sheets slide from the bottom and close the same way.
- `prefers-reduced-motion`: no slides or staggers. `prefers-reduced-transparency`: glass becomes solid `surface`.
- Desk: `/` focuses the jump box, `j`/`k` move through open items, `Esc` clears.

## Copy

- Plain words, active voice, sentence case. Buttons say what happens: "Retake", "Approve", "Check 2 photos".
- Headlines are about the unit, not the system: "Location doesn't match", "Can't tell which unit this is".
- Confidence reads as "91% sure".
- Errors say what happened and what to do: "Bankai can't check right now. Try again or ask the site lead."
- No names of people anywhere. People are role IDs.

## Stack

React and Vite in `apps/web`, Tailwind CSS v4 with these tokens as CSS variables (`@theme inline`), shadcn/ui only for the sheet, restyled to these tokens; small controls like the segmented control are our own. Types come from `@bankai/schemas`. Add a third-party component only when it does a job our own parts can't, and restyle it to this file.

## Landing page (`apps/landing`)

The landing is a pitch to Kaya's team, so it gets its own look; the app rules above still hold for anything that shows a verdict.

- Rhythm, after Planhat: a dark photo hero, then grouped bands of white and black (black story, white product and brief, black ecosystem and ways in, white numbers). The scroll story after the hero is the one orchestrated moment: its words light up, then the page turns from black to white.
- Hero: our own photo (gpt-image, no people, no text) seen through a fluted-glass shader (`src/hero/glass.ts`). The same photo frames product shots and the CTA panel.
- Colour: black `#000`, white, ink `#0a0a0a`; green `#3ECF8E` (on white use `#0e7a4b`) for Bankai only; amber only for a flagged state (window chrome like the terminal's traffic lights is exempt). Inter for everything, Geist Mono for record ids, steps and commands.
- Product shots are real screen recordings of the hosted app, never mockups. The MCP terminal replays a real run's output, condensed and labelled as such.
- No customer quotes or testimonials exist, so none appear. The big quote is Kaya's own Track 02 brief.
- Every number and record id comes from `EVAL_REPORT.md`, the README's live cost receipt, or `data/projects/alpha`. A future feature is labelled as one.
- Motion follows Emil Kowalski's rules: anything pressable scales to 0.97 in 160 ms on `--ease-out` (`cubic-bezier(0.23, 1, 0.32, 1)`); hover effects only on fine pointers; entrances play once per visit, staggered with shrinking gaps; content swapped in place crossfades with a short blur. Reduced motion keeps fades and drops all movement.

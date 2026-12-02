# Bankai design system

The look of every Bankai screen: the phone app, the desktop evidence view and, later, the landing page. Read this before you write or change UI. If something here and a screen disagree, this file wins; change it here first.

Direction: **Instrument**. A precise, quiet, dark tool in the spirit of Linear and Vercel. The people who use it are site engineers on a phone and developers judging it on a laptop. Both want to see the verdict and the evidence fast, so the chrome stays out of the way.

## Principles

1. **The verdict is the interface.** Every screen leads with one plain sentence ("GEN-3 is on the wrong pad"), then the checks, then the evidence. No dashboards of numbers.
2. **Every claim shows its source.** A check without its citation chip is a bug. Citations are tappable and open the cited record.
3. **Unknown never looks like a pass.** A check that was not judged gets a dashed hollow circle and the words "not judged". Never a check mark, never green.
4. **Greys carry structure, colour carries state.** See Colour.
5. **Never invent a value.** Show what the API returned. If a field is missing, leave it out or say it is missing.
6. **One motion at a time, and only to show what changed.**

## Colour

Neutrals do almost all the work. Hierarchy comes from brightness, not hue. There is no brand accent: the primary action is the light pill.

| Token | Hex | Use |
|---|---|---|
| `canvas` | `#0A0B0D` | Page background |
| `surface` | `#0F1012` | Panels, sheets, check lists |
| `raised` | `#141518` | Selected or highlighted row inside a surface |
| `line` | `#1F2125` | Hairline dividers and panel borders |
| `line-strong` | `#26282D` | Button outlines, chip borders |
| `ink` | `#EDEEF0` | Headlines, primary text, primary button fill |
| `ink-2` | `#D0D6E0` | Secondary text, chip text |
| `muted` | `#8A8F98` | Body descriptions, reasons, icons |
| `faint` | `#62666D` | Captions, timestamps, "not judged". Never for body copy |

State colours, used only on icons, dots, small squares and the status word. Row text stays grey.

| Token | Hex | Means |
|---|---|---|
| `pass` | `#3FB950` | Check passed, connection live, record current |
| `flag` | `#E5A73A` | Verdict flagged, check failed but fixable |
| `block` | `#F0645A` | Install blocked, recording dot, hard failure |
| needs a person | `ink` with the person icon | Hand-off. Neutral on purpose: it is not a failure |

Rules:

- Colour never works alone. Always pair it with an icon and a word.
- No gradients on buttons, cards or text. No coloured row backgrounds; a highlighted row uses `raised`.
- Contrast: body text at least 4.5:1 on its background. `faint` is for 12px captions and disabled states only.

## Type

- **Geist** (Vercel's typeface, from the `geist` npm package, bundled with the app) for all UI text. Weights 400 and 500, 600 only for the wordmark. Never 700.
- **Geist Mono** for anything that is an identifier or a measurement: equipment tags (`GEN-3`), citation refs (`PO-1001#L3`, `E-201 rev C`, `SUB-03`), locations (`PAD-B`), timestamps (`0:03`), confidence (`conf 0.91`), dates in records. Mono means "this is a value from the record", so do not use it for decoration or labels.
- Sentence case everywhere. No all-caps labels, no eyebrow text above headings.

| Role | Size / line height | Weight | Tracking |
|---|---|---|---|
| Verdict headline (phone) | 28 / 1.15 | 500 | -0.02em |
| Verdict headline (desktop) | 32 / 1.15 | 500 | -0.02em |
| Section title, record title | 15 to 18 / 1.3 | 500 | 0 |
| Body, check name | 14 / 1.5 | 400 | 0 |
| Reason, description | 13 to 14 / 1.5 | 400 | 0 |
| Caption, timestamp | 12 / 1.4 | 400 | 0 |

## Space, shape, elevation

- 4px base. Common steps: 4, 8, 12, 14, 16, 20, 24, 32. Phone screen padding 16px.
- Radii: 6px chips and inputs, 12px panels and cards, 16px top corners of bottom sheets, 999px buttons and pills. Nothing else.
- Elevation comes from a lighter surface plus a 1px border, never a drop shadow. The one exception is the backdrop dim behind a sheet (`rgba(0,0,0,.55)`).
- Touch targets at least 44px. Phone buttons are 46px tall.

## Components

- **Status line**: small state mark (8px square for flagged/blocked, person icon for needs a person) plus the status word in its colour, `conf 0.91` in mono `faint` on the right.
- **Check row**: icon (16px), check name, reason in `muted`, citation chip on the right. Pass is a check mark in `pass`; flagged is a circled exclamation in `flag`; blocked is a square minus in `block`; not judged is a dashed hollow circle in `faint` with the words "not judged".
- **Citation chip**: mono 12px, `ink-2` on 4% white, 1px `line-strong` border, 6px radius. Tapping opens the evidence sheet for that citation.
- **Evidence sheet**: bottom sheet with a drag handle, title "<check> cites" over the ref in mono, then one panel per record (key/value rows, mono values). A superseded revision is struck through in `faint`. A photo citation shows the image with the cited region drawn as a 1px `ink` box.
- **Buttons**: primary is a light pill (`ink` fill, `canvas` text). Secondary is an outline pill (`line-strong` border, `ink-2` text). One primary per screen.
- **Role toggle**: approver is picked from role IDs (`SUPT-01`, `PM-01`) as a segmented pill toggle. Never a text field, never a name.
- **Proposed update card**: field name, old value struck through, arrow, new value (mono), "said at 0:03" or the photo it came from, confidence, role toggle, then Reject and Approve. After approval the card shows "Approved by SUPT-01" in place.
- **Walk mode viewfinder**: full-bleed camera, corner guides around the target, glass chips (62% canvas plus 14px blur, 8% white border) for location and connection, hold-to-talk button (88px, ring fills while held), recording dot, timer and waveform above it.
- **Connection badge**: dot plus "Live", "Replay" or "Offline". Replay must say so on every screen.

Icons: Phosphor or Lucide, stroke style, 1.6 to 2px, 14 to 18px. No emoji.

## Motion and micro-interactions

- Durations 120 to 220ms, ease-out; sheets use a short spring. Nothing loops except the recording waveform.
- Hold-to-talk: ring fills while held; `navigator.vibrate(10)` on press and release where supported.
- When a verdict arrives, the sheet slides up and the checks resolve top to bottom, about 40ms apart. That is the only automatic motion on the screen.
- Approve and Reject change in place (button becomes the confirmation). No toasts for things the screen already shows.
- Desktop: `/` focuses the jump box, `j`/`k` move through open items, `Enter` opens one, `Esc` closes a sheet.
- `prefers-reduced-motion`: no slides or staggers, only opacity.

## Copy

- Plain words, active voice, sentence case. The button says what happens: "Retake", "Approve", "Send to SUPT-01".
- Verdict headlines are one sentence about the unit, not about the system: "Can't tell which unit this is", not "Identity check returned unknown".
- Errors say what happened and what to do: "Bankai can't check right now. Try again or ask the site lead."
- No names of people anywhere. People are role IDs.

## Stack

React and Vite in `apps/web`, Tailwind CSS v4 with the tokens above as theme variables, shadcn/ui as the base for accessible parts (sheet, dialog, toggle group, tooltip), restyled to these tokens. Types come from `@bankai/schemas`. Add a third-party component only when it does a job our own parts can't, and restyle it to this file.

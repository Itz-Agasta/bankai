# Bankai Field App Design

## Direction contract

**THESIS:** The phone is a commissioning sheet with a camera cut into it. It refuses the generic dark scanner dashboard and keeps the current field task legible in direct light.

**OWN-WORLD:** Near-white inspection stock, charcoal ink, cobalt actions, sparse semantic amber/red/green, functional framing marks, evidence trays, and explicit result stamps. Controls are solid, tactile, and familiar.

**STORY:** Pick the work, capture the required evidence, submit it, then understand the verdict without leaving Capture.

**FIRST VIEWPORT:** Home opens with the active project, one dominant equipment action, a smaller voice action, and the privacy rule. Capture gives the camera or recorder most of the viewport and keeps the submit action in thumb reach.

**FORM:** Commissioning inspection sheet, fifth grounded direction, staged as a swept work surface where only the active tool enters the center. Seed `5a41dcda`.

## Mode

Operate. Task clarity, familiar controls, and visible state outrank expression.

## Color

- `--paper`: `#f4f5f2`
- `--surface`: `#ffffff`
- `--ink`: `#171a1d`
- `--muted`: `#626a70`
- `--line`: `#cdd1d0`
- `--action`: `#1647c7`
- `--action-pressed`: `#10369d`
- `--success`: `#147a42`
- `--warning`: `#946200`
- `--danger`: `#b42318`

Cobalt belongs to actions and selection. Semantic colors appear only when they communicate a real result or problem.

## Typography

Use the platform system sans stack for fast rendering and field familiarity. Headings are compact and heavy. Body copy remains at least 16px on phones; compact control labels may use 14px with clear contrast. Use tabular numerals for timers and measurements.

## Shape and depth

Panels use a 16px radius, controls use 12px, and compact status chips may be pills. Elevation is reserved for the sticky action dock and bottom sheets. Most grouping uses space and one-pixel rules.

## Layout

The phone layout is the primary layout from 320px upward. Content is a single column with 16px page gutters and 44px minimum interactive targets. At 760px, Home becomes a restrained two-column work surface and Capture keeps the live tool beside its evidence panel. The content max width is 1040px.

## Motion

Motion communicates state only. Controls respond in 160-200ms. Capture, processing, and result states use a short opacity entrance; reduced motion removes the transition without hiding content.

## Component rules

- Camera and recorder are work surfaces, not decorative cards.
- Pass, fail, and unknown always use icon, label, and color together.
- Loading describes the active backend step and preserves the final layout footprint.
- Errors name the problem and the recovery action.
- Every interactive target is at least 44 by 44 pixels.
- Evidence and approval remain inline in Capture; they do not create more routes.

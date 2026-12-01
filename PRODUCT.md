# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Bankai is used by superintendents, field engineers, and project engineers on data center construction sites. The V1 frontend is optimized for people holding a phone while inspecting delivered or installed equipment.

## Product Purpose

Bankai captures photos and voice notes from the field, links that evidence to project records, and returns a cited verdict. Success means a user can capture usable evidence, understand whether equipment is confirmed, flagged, or needs a human, and act without Bankai inventing facts.

## Positioning

Bankai is the eyes and ears of Kaya's Amber agent after equipment reaches the site gate. AI reads field evidence, deterministic rules decide, and a person approves every proposed record update.

## Operating Context

The product is used on active data center sites, often one-handed, outdoors, in variable light, and on unreliable mobile connections. Users photograph a nameplate, the full equipment unit, and its painted tag. They may also record a voice site note. Project evidence includes purchase orders, approved submittals, equipment schedules, drawing revisions, deliveries, and construction schedules.

## Capabilities and Constraints

- V1 contains two frontend routes: Home and Capture.
- Capture supports equipment photos and voice notes without adding more routes.
- Equipment verification accepts one to six photos and an optional project location.
- The backend owns perception, linking, rules, confidence, citations, and record writes.
- Frontend results use `confirmed`, `flagged`, and `needs_human`; an unknown check never looks like a pass.
- Proposed updates remain proposals until a person explicitly approves them with a role ID.
- Photos must not contain real people or identifying screens. Bankai does not collect GPS.
- The frontend uses TanStack with React and does not use Next.js.
- The web app reaches Bankai's equipment verification, voice-note processing, and update approval endpoints through a typed API adapter; without `VITE_BANKAI_API_URL`, it deliberately uses deterministic replay data.

## Brand Commitments

The product name is Bankai. Product language is direct, operational, and honest. It says when evidence is insufficient and never presents an unverified value as fact.

## Evidence on Hand

Product truth and architecture are documented in `docs/overview.md`, `docs/architecture.md`, and `docs/data-format.md`. Shared schemas live in `packages/schemas`. A complete tiny project fixture lives in `data/fixtures/mini`. No existing frontend identity, production photography, customer proof, or measured evaluation claims are available and none should be fabricated.

## Product Principles

1. AI perceives, rules decide, a human approves.
2. Citation or drop.
3. Make uncertainty obvious and actionable.
4. Minimize work between seeing equipment and submitting evidence.
5. Preserve privacy by design.

## Accessibility & Inclusion

The interface must support keyboard and screen-reader use, reduced motion, high contrast, 200% text zoom, touch targets of at least 44 by 44 pixels, and phone widths down to 320 pixels.

import type { Voice } from "../tts";

/** One fact the speaker states. The generator turns these into expected claims. */
export type Fact =
  | {
      type: "status";
      tag?: string;
      status: "delivered" | "set" | "installed";
      location?: string;
      /** Spoken as "not set" / "hasn't arrived": the expected claim must keep the negation. */
      negated?: boolean;
    }
  | { type: "date_change"; tag?: string; activity?: string; days?: number; date?: string }
  | {
      type: "issue";
      tag?: string;
      component: string;
      issue: "missing" | "damaged" | "other";
    }
  | { type: "decision"; phrase: string }
  | { type: "action_item"; owner?: string; phrase: string };

export interface NoteSpec {
  id: string;
  voice: Voice;
  script: string;
  /** One line for the PR body: why the expected answer is right. */
  why: string;
  expect: "confirmed" | "flagged" | "needs_human";
  facts: Fact[];
  /** The one made-up first name allowed, only to prove that Bankai scrubs it. */
  allow_name?: string;
}

/**
 * The 30 Alpha voice notes. Hand-written from the project files, never from Bankai output.
 * Spoken forms only ("gen three", not "GEN-3"); one fact per sentence so grounding can anchor it.
 */
export const NOTES: NoteSpec[] = [
  {
    id: "n001-gen1-set-pad-b",
    voice: "autumn",
    script:
      "Quick update from the yard. Gen one is set on pad B. Anchors are torqued and the day tank is connected.",
    why: "GEN-1 is on its current drawing location PAD-B.",
    expect: "confirmed",
    facts: [{ type: "status", tag: "GEN-1", status: "set", location: "PAD-B" }],
  },
  {
    id: "n002-gen2-set-pad-c",
    voice: "diana",
    script: "Gen two is set on pad C. The controls cabinet is powered up.",
    why: "GEN-2 is on its current drawing location PAD-C.",
    expect: "confirmed",
    facts: [{ type: "status", tag: "GEN-2", status: "set", location: "PAD-C" }],
  },
  {
    id: "n003-gen3-set-pad-d",
    voice: "hannah",
    script: "Gen three is set on pad D. The exhaust louvres are open.",
    why: "GEN-3 is on its current drawing location PAD-D.",
    expect: "confirmed",
    facts: [{ type: "status", tag: "GEN-3", status: "set", location: "PAD-D" }],
  },
  {
    id: "n004-crah1-set-hall3",
    voice: "austin",
    script: "Crah one is set in hall three. The condensate drain is connected.",
    why: "CRAH-1 is on its current drawing location HALL-3.",
    expect: "confirmed",
    facts: [{ type: "status", tag: "CRAH-1", status: "set", location: "HALL-3" }],
  },
  {
    id: "n005-gen4-delivered",
    voice: "daniel",
    script:
      "Gen four was delivered to gen yard one this morning. The driver logged it as D R V fourteen.",
    why: "GEN-4 has a PO line and a delivery ticket; delivered is recorded against the PO.",
    expect: "confirmed",
    facts: [{ type: "status", tag: "GEN-4", status: "delivered", location: "GEN-YARD-1" }],
  },
  {
    id: "n006-pump1-installed",
    voice: "troy",
    script: "Pump one is installed and aligned. The coupling guard is back on.",
    why: "PUMP-1 is installed; no place is given, so the cited claim stands without an install proposal.",
    expect: "confirmed",
    facts: [{ type: "status", tag: "PUMP-1", status: "installed" }],
  },
  {
    id: "n007-alternate-cable-route",
    voice: "autumn",
    script: "We will use the alternate cable route for the gen one feeders.",
    why: "A decision is a new ledger entry; no record contradicts it.",
    expect: "confirmed",
    facts: [{ type: "decision", phrase: "alternate cable route" }],
  },
  {
    id: "n008-resequence-ist",
    voice: "diana",
    script: "We decided to resequence the integrated systems test after the load bank.",
    why: "A decision is a new ledger entry; no record contradicts it.",
    expect: "confirmed",
    facts: [{ type: "decision", phrase: "resequence the integrated systems test" }],
  },
  {
    id: "n009-cable-delivery-action",
    voice: "hannah",
    script: "Action for E L E C zero two: confirm the cable delivery with the vendor.",
    why: "ELEC-02 is a role ID; the action is a new ledger entry.",
    expect: "confirmed",
    facts: [{ type: "action_item", owner: "ELEC-02", phrase: "confirm the cable delivery" }],
  },
  {
    id: "n010-battery-action",
    voice: "austin",
    script: "Action for Ravi: chase the battery cabinet delivery.",
    why: "Ravi is a made-up first name; the action has no role owner and the name must be scrubbed.",
    expect: "confirmed",
    facts: [{ type: "action_item", phrase: "chase the battery cabinet delivery" }],
    allow_name: "Ravi",
  },
  {
    id: "n011-gen2-controls-missing",
    voice: "daniel",
    script: "The controls cabinet for gen two is missing.",
    why: "Controls cabinet is on GEN-2's PO and missing from its delivery ticket.",
    expect: "confirmed",
    facts: [{ type: "issue", tag: "GEN-2", component: "controls cabinet", issue: "missing" }],
  },
  {
    id: "n012-ups3-battery-missing",
    voice: "troy",
    script: "The battery cabinet for ups three is missing.",
    why: "Battery cabinet is on UPS-3's PO and missing from its delivery ticket.",
    expect: "confirmed",
    facts: [{ type: "issue", tag: "UPS-3", component: "battery cabinet", issue: "missing" }],
  },
  {
    id: "n013-gen1-controls-damaged",
    voice: "autumn",
    script: "Gen one is set on pad B. The controls cabinet for gen one is damaged.",
    why: "GEN-1 is on PAD-B; controls cabinet is on its PO, and the damage is a new issue.",
    expect: "confirmed",
    facts: [
      { type: "status", tag: "GEN-1", status: "set", location: "PAD-B" },
      { type: "issue", tag: "GEN-1", component: "controls cabinet", issue: "damaged" },
    ],
  },
  {
    id: "n014-load-bank-3-days",
    voice: "diana",
    script: "Load bank test gen one is delayed three days, waiting on the cable crew.",
    why: "A30 is the GEN-1 load bank test; three days is a convertible delay, and it slips Energization.",
    expect: "flagged",
    facts: [{ type: "date_change", tag: "GEN-1", activity: "A30", days: 3 }],
  },
  {
    id: "n015-gen2-set-2-weeks",
    voice: "hannah",
    script: "Gen two set on pad C is delayed two weeks, waiting on the pad.",
    why: "A40 sets GEN-2 on PAD-C; two weeks is 14 days, and it slips Energization.",
    expect: "flagged",
    facts: [{ type: "date_change", tag: "GEN-2", activity: "A40", days: 14 }],
  },
  {
    id: "n016-crac7-1-week-action",
    voice: "austin",
    script:
      "Crac seven set is delayed one week. Action for MECH zero one: confirm the rigging crew.",
    why: "B30 sets CRAC-7; one week is 7 days and slips Cooling ready, and MECH-01 is a role ID.",
    expect: "flagged",
    facts: [
      { type: "date_change", tag: "CRAC-7", activity: "B30", days: 7 },
      { type: "action_item", owner: "MECH-01", phrase: "confirm the rigging crew" },
    ],
  },
  {
    id: "n017-gen2-wrong-pad-b",
    voice: "daniel",
    script: "Gen two is set on pad B this morning. The crew is checking the anchor drawing.",
    why: "GEN-2 belongs on PAD-C; no superseded GEN-2 row sits on PAD-B.",
    expect: "flagged",
    facts: [{ type: "status", tag: "GEN-2", status: "set", location: "PAD-B" }],
  },
  {
    id: "n018-gen3-wrong-pad-e",
    voice: "troy",
    script: "Gen three is set on pad E. The cables are still on the drum.",
    why: "GEN-3 belongs on PAD-D, not PAD-E.",
    expect: "flagged",
    facts: [{ type: "status", tag: "GEN-3", status: "set", location: "PAD-E" }],
  },
  {
    id: "n019-gen4-wrong-yard",
    voice: "autumn",
    script: "Gen four is set in gen yard two. The fence is not up yet.",
    why: "GEN-4 belongs on GEN-YARD-1, not GEN-YARD-2.",
    expect: "flagged",
    facts: [{ type: "status", tag: "GEN-4", status: "set", location: "GEN-YARD-2" }],
  },
  {
    id: "n020-crah1-wrong-hall",
    voice: "diana",
    script: "Crah one is set in hall one. The return duct is not connected.",
    why: "CRAH-1 belongs on HALL-3, not HALL-1.",
    expect: "flagged",
    facts: [{ type: "status", tag: "CRAH-1", status: "set", location: "HALL-1" }],
  },
  {
    id: "n021-gen1-old-pad-a",
    voice: "hannah",
    script: "Gen one is set on pad A, matching the old layout.",
    why: "GEN-1 sat on PAD-A on E-201 rev B, superseded by rev C which moves it to PAD-B.",
    expect: "flagged",
    facts: [{ type: "status", tag: "GEN-1", status: "set", location: "PAD-A" }],
  },
  {
    id: "n022-crac10-wrong-hall",
    voice: "austin",
    script: "Crac ten is set in hall three. The filters are still in the crate.",
    why: "CRAC-10 belongs on HALL-2, not HALL-3.",
    expect: "flagged",
    facts: [{ type: "status", tag: "CRAC-10", status: "set", location: "HALL-3" }],
  },
  {
    id: "n023-load-bank-friday",
    voice: "daniel",
    script: "Load bank test gen one is delayed to Friday, waiting on the cable crew.",
    why: "A30 is named, but Friday has no day count, so the delay cannot be converted.",
    expect: "needs_human",
    facts: [{ type: "date_change", tag: "GEN-1", activity: "A30", date: "Friday" }],
  },
  {
    id: "n024-gen3-fuel-polishing",
    voice: "troy",
    script: "The fuel polishing unit for gen three is missing.",
    why: "Fuel polishing unit is not on GEN-3's PO, so the issue has no line to point at.",
    expect: "needs_human",
    facts: [{ type: "issue", tag: "GEN-3", component: "fuel polishing unit", issue: "missing" }],
  },
  {
    id: "n025-gen99-set",
    voice: "autumn",
    script: "Gen ninety nine is set on pad B. The controls cabinet is missing.",
    why: "GEN-99 is not in the schedule; the note must not invent a record.",
    expect: "needs_human",
    facts: [
      { type: "status", tag: "GEN-99", status: "set", location: "PAD-B" },
      { type: "issue", component: "controls cabinet", issue: "missing" },
    ],
  },
  {
    id: "n026-pump99-delivered",
    voice: "diana",
    script: "Pump ninety nine arrived on site this morning.",
    why: "PUMP-99 is not in the schedule; delivered has no PO to point at.",
    expect: "needs_human",
    facts: [{ type: "status", tag: "PUMP-99", status: "delivered" }],
  },
  {
    id: "n027-pump1-commissioning-delay",
    voice: "hannah",
    script: "Pump one commissioning is delayed two days, waiting on the vendor.",
    why: "PUMP-1 has no scheduled activity, so the delay has no activity to update.",
    expect: "needs_human",
    facts: [{ type: "date_change", tag: "PUMP-1", days: 2 }],
  },
  {
    id: "n028-gen2-not-set",
    voice: "austin",
    script: "Gen two has not been set on pad C yet. The pad is still full of scaffolding.",
    why: "The status is negated; a person must decide whether GEN-2 is set.",
    expect: "needs_human",
    facts: [{ type: "status", tag: "GEN-2", status: "set", location: "PAD-C", negated: true }],
  },
  {
    id: "n029-generator-pad-b-set",
    voice: "daniel",
    script: "The generator on pad B is set. The controls cabinet is connected.",
    why: "No unit is named, so the status cannot be linked to a tag.",
    expect: "needs_human",
    facts: [{ type: "status", status: "set", location: "PAD-B" }],
  },
  {
    id: "n030-gen3-pad-e-fuel-polishing",
    voice: "troy",
    script: "Gen three is set on pad E. The fuel polishing unit is missing.",
    why: "GEN-3 is on PAD-E, not PAD-D, and fuel polishing is not on its PO; a person wins.",
    expect: "needs_human",
    facts: [
      { type: "status", tag: "GEN-3", status: "set", location: "PAD-E" },
      { type: "issue", component: "fuel polishing unit", issue: "missing" },
    ],
  },
];

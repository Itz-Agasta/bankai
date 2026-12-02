import { describe, expect, test } from "bun:test";
import { CheckName } from "@bankai/schemas";
import {
  checkView,
  citeLabel,
  formatConf,
  headline,
  readinessView,
  reasonText,
  leadCitation,
  spokenVerdict,
  statusView,
} from "../src/lib/present";
import { check, verdict } from "./fixtures";

describe("checkView", () => {
  test("unknown never looks like a pass", () => {
    for (const name of CheckName.options) {
      const v = checkView(check({ name, result: "unknown" }));
      expect(v.tone).toBe("unknown");
      expect(v.note).toBe("not judged");
    }
  });
  test("fail is flagged, pass is pass", () => {
    expect(checkView(check({ name: "location", result: "fail" })).tone).toBe("flag");
    expect(checkView(check({ name: "schedule_impact" })).label).toBe("Schedule impact");
  });
});

describe("statusView and readiness", () => {
  test("words", () => {
    expect(statusView(verdict({ status: "needs_human" }))).toEqual({
      tone: "human",
      word: "Needs a person",
    });
    expect(readinessView({ status: "blocked", blockers: ["location", "spec"] })).toEqual({
      tone: "block",
      text: "Blocked on location, spec",
    });
    expect(readinessView({ status: "unknown", blockers: [] }).tone).toBe("unknown");
  });
});

describe("headline", () => {
  test("confirmed", () => {
    expect(headline(verdict())).toBe("Everything checks out");
  });
  test("flagged uses first failing check", () => {
    const v = verdict({
      status: "flagged",
      checks: [check({ name: "identity" }), check({ name: "location", result: "fail" })],
    });
    expect(headline(v)).toBe("Location doesn't match");
  });
  test("null tag with candidates", () => {
    expect(
      headline(
        verdict({ status: "needs_human", subject_tag: null, candidates: ["GEN-1", "GEN-3"] }),
      ),
    ).toBe("Can't tell which unit this is");
    expect(headline(verdict({ status: "needs_human", subject_tag: null }))).toBe(
      "Can't identify this unit",
    );
  });
});

describe("citeLabel", () => {
  test("labels", () => {
    expect(citeLabel({ kind: "drawing", ref: "E-201@revC" })).toBe("E-201 rev C");
    expect(citeLabel({ kind: "po_line", ref: "PO-1001#L3" })).toBe("PO-1001#L3");
    expect(citeLabel({ kind: "equipment_schedule_row", ref: "equipment_schedule.csv#GEN-3" })).toBe(
      "Schedule GEN-3",
    );
    expect(citeLabel({ kind: "photo_region", ref: "ab12.jpg#bbox(1,2,3,4)" })).toBe("Photo region");
    expect(citeLabel({ kind: "audio_span", ref: "n.webm@3.0-7.5" })).toBe("0:03");
    expect(citeLabel({ kind: "action_item", ref: "actions.json#new-1" })).toBe("New action");
    expect(citeLabel({ kind: "submittal", ref: "SUB-03" })).toBe("SUB-03");
  });
});

describe("spokenVerdict", () => {
  test("flagged", () => {
    const v = verdict({
      status: "flagged",
      checks: [
        check({
          name: "location",
          result: "fail",
          reason: "matches E-201 rev B, superseded by rev C",
        }),
      ],
    });
    expect(spokenVerdict(v)).toBe("Flagged. Location: Matches E-201 rev B, superseded by rev C.");
  });
  test("needs_human with retake", () => {
    const v = verdict({
      status: "needs_human",
      retake_request: { region: "nameplate", why: "glare on serial" },
    });
    expect(spokenVerdict(v)).toBe("Needs a person. Retake the nameplate: Glare on serial.");
  });
  test("speaks codes as words", () => {
    const v = verdict({
      status: "flagged",
      checks: [check({ name: "location", result: "fail", reason: "location_not_in_project" })],
    });
    expect(spokenVerdict(v)).toBe("Flagged. Location: Location not on the drawings.");
  });
  test("confirmed", () => {
    expect(spokenVerdict(verdict())).toBe("Confirmed. GEN-3.");
  });
});

test("formatConf", () => {
  expect(formatConf(0.914)).toBe("91% sure");
});

test("reasonText humanizes codes and capitalizes", () => {
  expect(reasonText("components_not_observed")).toBe("Parts out of frame");
  expect(reasonText("ratings_match")).toBe("Ratings match the order");
  expect(reasonText("some_new_code")).toBe("Some new code");
  expect(reasonText("belongs at HALL-3 (M-301 rev B)")).toBe("Belongs at HALL-3 (M-301 rev B)");
});

test("leadCitation prefers the document over the schedule row and skips photos", () => {
  const c = check({
    name: "location",
    result: "fail",
    citations: [
      { kind: "equipment_schedule_row", ref: "equipment_schedule.csv#CRAH-1" },
      { kind: "photo_region", ref: "a.jpg#full" },
      { kind: "drawing", ref: "M-301@revB" },
    ],
  });
  expect(leadCitation(c)).toEqual({ kind: "drawing", ref: "M-301@revB" });
  expect(leadCitation(check({ name: "identity" }))).toBeNull();
});

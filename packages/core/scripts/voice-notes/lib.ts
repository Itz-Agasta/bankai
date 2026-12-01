import type { Project } from "@bankai/core";
import type { NoteScenario, Word } from "@bankai/schemas";
import { normalizeLocation } from "../../src/link/normalize";
import { impactOf } from "../../src/rules/schedule-impact";
import { findNames, nameKey, vocabOf } from "../../src/note/ground";
import { isVoice, MAX_CHARS, VOICES } from "../tts";
import type { Fact, NoteSpec } from "./catalogue";

export type ExpectedClaim = NoteScenario["expected"]["claims"][number];
export type Expected = NoteScenario["expected"];

const wordsOf = (sentence: string): Word[] =>
  sentence.split(/\s+/).map((text, i) => ({ i, text, start: i, end: i + 1 }));

const linkedTag = (tag: string | undefined, project: Project) =>
  tag && project.byTag.has(tag) ? tag : undefined;

/** The expected claim, derived from the fact and the project, never from a Bankai run. */
function claimOf(fact: Fact, spec: NoteSpec, project: Project): ExpectedClaim {
  switch (fact.type) {
    case "status": {
      const tag = linkedTag(fact.tag, project);
      const base: ExpectedClaim = { type: "status", ...(tag ? { tag } : {}) };
      const where = fact.location ? normalizeLocation(fact.location) : null;
      // A confirmed delivery records the status only; the place is not carried into the proposal.
      if (spec.expect === "confirmed" && fact.status === "delivered")
        return { ...base, value: fact.negated ? "not delivered" : "delivered" };
      // A non-confirmed claim still needs its status (and place, when spoken) in the answer.
      if (spec.expect !== "confirmed") {
        // Keep the status too: "installed at PAD-B" must not satisfy a "set at PAD-B" fact.
        if (fact.negated)
          return { ...base, value: `not ${fact.status}${where ? ` at ${where}` : ""}` };
        // Without a place there is nothing extra to require: "installed" may be spoken as "set".
        if (fact.status === "delivered") return base;
        return where ? { ...base, value: `${fact.status} at ${where}` } : base;
      }
      if (where) return { ...base, value: `${fact.status} at ${where}` };
      return { ...base, value: fact.status };
    }
    case "date_change": {
      const tag = linkedTag(fact.tag, project);
      const base: ExpectedClaim = {
        type: "date_change",
        ...(tag ? { tag } : {}),
        ...(fact.activity ? { activity: fact.activity } : {}),
      };
      if (fact.days === undefined) return fact.date ? { ...base, value: fact.date } : base;
      if (!fact.activity) {
        // `linkClaim` falls back to the unit's only activity, so the proposal adds to its delay.
        const own = fact.tag ? project.activities.filter((a) => a.tag === fact.tag) : [];
        const prior = own.length === 1 ? (own[0]!.delay_days ?? 0) : 0;
        return { ...base, value: String(prior + fact.days) };
      }
      const activity = project.activityById.get(fact.activity);
      const total = (activity?.delay_days ?? 0) + fact.days;
      return { ...base, value: String(total) };
    }
    case "issue": {
      const tag = linkedTag(fact.tag, project);
      // The issue kind distinguishes "missing" from "damaged"; keep both words.
      return {
        type: "issue",
        ...(tag ? { tag } : {}),
        value: `${fact.component} ${fact.issue}`,
      };
    }
    case "decision":
      return { type: "decision", value: fact.phrase };
    case "action_item":
      return { type: "action_item", value: fact.owner ?? fact.phrase };
  }
}

export const deriveExpected = (spec: NoteSpec, project: Project): Expected => ({
  status: spec.expect,
  claims: spec.facts.map((fact) => claimOf(fact, spec, project)),
});

interface Assessment {
  human: string[];
  conflict: string[];
}

/** A small, independent model of the note rules: what would make this note uncertain or conflict. */
function assess(spec: NoteSpec, project: Project): Assessment {
  const human: string[] = [];
  const conflict: string[] = [];
  for (const fact of spec.facts) {
    switch (fact.type) {
      case "status": {
        if (!fact.tag) {
          human.push("unit not named");
          break;
        }
        const row = project.byTag.get(fact.tag);
        if (!row) {
          human.push(`unknown tag ${fact.tag}`);
          break;
        }
        // A negated status needs a person even when the records agree with the place.
        if (fact.negated) {
          human.push(`negated status for ${fact.tag}`);
          break;
        }
        if (fact.status === "delivered") {
          if (!project.poByTag.has(fact.tag)) human.push(`no PO for ${fact.tag}`);
          break;
        }
        if (!fact.location) break;
        const at = normalizeLocation(fact.location);
        if (!project.locations.has(at)) {
          human.push(`location ${at} not in project`);
          break;
        }
        if (normalizeLocation(row.location) !== at)
          conflict.push(`${fact.tag} belongs at ${row.location}`);
        break;
      }
      case "date_change": {
        if (fact.days === undefined) {
          human.push("calendar date without a day count");
          break;
        }
        let activity: Project["activities"][number] | undefined;
        if (!fact.activity) {
          const own = project.activities.filter((a) => a.tag === fact.tag);
          if (own.length !== 1) {
            human.push(`no single scheduled activity for ${fact.tag ?? "the unit"}`);
            break;
          }
          // `linkClaim` falls back to the unit's only activity; price that delay the same way.
          activity = own[0]!;
        } else {
          activity = project.activityById.get(fact.activity);
          if (!activity) {
            human.push(`unknown activity ${fact.activity}`);
            break;
          }
          if (fact.tag && activity.tag && activity.tag !== fact.tag)
            human.push(`activity ${activity.id} belongs to ${activity.tag}`);
        }
        // A delay that slips a milestone is a conflict, not an all-clear.
        const impact = impactOf(project.activities, [activity!], {
          low: fact.days,
          likely: fact.days,
          high: fact.days,
          unit: "days",
        });
        if (impact.result === "fail") conflict.push(`${activity!.id} delay slips a milestone`);
        else if (impact.result === "unknown") human.push(`cannot price delay on ${activity!.id}`);
        break;
      }
      case "issue": {
        if (!fact.tag) {
          human.push("issue without a unit");
          break;
        }
        const po = project.poByTag.get(fact.tag);
        if (!po) {
          human.push(`no PO for ${fact.tag}`);
          break;
        }
        if (!po.components.includes(fact.component))
          human.push(`${fact.component} not on the PO for ${fact.tag}`);
        break;
      }
      case "decision":
      case "action_item":
        break;
    }
  }
  return { human, conflict };
}

/** Every reason a catalogue entry is not a valid, project-grounded exam question. */
export function validateCatalogue(specs: NoteSpec[], project: Project): string[] {
  const errors: string[] = [];
  const vocab = vocabOf(project);
  const ids = new Set<string>();
  const voices = new Map<string, number>();

  for (const spec of specs) {
    const at = `${spec.id}: `;
    if (!/^n\d{3}-[a-z0-9-]+$/.test(spec.id))
      errors.push(`${at}id must look like nNNN-lower-case-name`);
    if (ids.has(spec.id)) errors.push(`${at}duplicate id`);
    ids.add(spec.id);
    if (!isVoice(spec.voice)) errors.push(`${at}unknown voice ${spec.voice}`);
    voices.set(spec.voice, (voices.get(spec.voice) ?? 0) + 1);

    const text = spec.script.trim();
    if (!text) errors.push(`${at}script is empty`);
    if (text.length > MAX_CHARS)
      errors.push(`${at}script is ${text.length} characters, Orpheus takes at most ${MAX_CHARS}`);
    if (/[^\x20-\x7E]/.test(text)) errors.push(`${at}script must be printable ASCII`);
    if (/@|https?:\/\//i.test(text)) errors.push(`${at}script looks like an email or URL`);
    if (/\b\d{3}[- ]\d{3}[- ]\d{4}\b/.test(text))
      errors.push(`${at}script looks like a phone number`);

    const names = findNames(wordsOf(text), vocab);
    if (spec.allow_name) {
      const allowed = nameKey(spec.allow_name);
      if (!names.has(allowed))
        errors.push(`${at}allow_name "${spec.allow_name}" is not a name in the script`);
      const extra = [...names].filter((n) => n !== allowed);
      if (extra.length) errors.push(`${at}unexpected name(s): ${extra.join(", ")}`);
    } else if (names.size) {
      errors.push(`${at}name(s) in script: ${[...names].join(", ")}`);
    }

    spec.facts.forEach((fact, i) => {
      // The phrase is part of the script the speaker reads; check the text, not a model reply.
      if (
        (fact.type === "decision" || fact.type === "action_item") &&
        !text.toLowerCase().includes(fact.phrase.toLowerCase())
      )
        errors.push(`${at}fact ${i + 1} phrase "${fact.phrase}" is not in the script`);
    });

    // Expected status comes from the project files and the hand-written facts, never from a
    // Bankai run: the note set is scored afterwards, so a note Bankai would miss must stay in.
    const assessment = assess(spec, project);
    const human = assessment.human;
    const want = human.length
      ? "needs_human"
      : assessment.conflict.length
        ? "flagged"
        : "confirmed";
    if (spec.expect !== want) {
      const reason = human.length
        ? human.join("; ")
        : assessment.conflict.length
          ? assessment.conflict.join("; ")
          : "no conflict or uncertainty";
      errors.push(`${at}expect ${spec.expect}, but the facts give ${want} (${reason})`);
    }
  }

  for (const voice of VOICES) {
    const n = voices.get(voice) ?? 0;
    if (n !== 5) errors.push(`voice ${voice}: ${n} notes, expected 5`);
  }
  return errors;
}

export const estimateCost = (specs: NoteSpec[]) =>
  specs.reduce((sum, spec) => sum + (spec.script.trim().length * 22) / 1e6, 0);

export const formatClaims = (claims: ExpectedClaim[]) =>
  claims
    .map((claim) => {
      const ref = claim.tag ?? claim.activity ?? "";
      return `${claim.type}${ref ? ` ${ref}` : ""}${claim.value ? ` "${claim.value}"` : ""}`;
    })
    .join(" + ");

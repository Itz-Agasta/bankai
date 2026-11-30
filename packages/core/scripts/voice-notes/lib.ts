import type { Project } from "@bankai/core";
import type { NoteScenario, Word } from "@bankai/schemas";
import type { RawClaim } from "../../src/models/extract";
import { normalizeLocation } from "../../src/link/normalize";
import { impactOf } from "../../src/rules/schedule-impact";
import { findNames, ground, nameKey, vocabOf, type Vocab } from "../../src/note/ground";
import { isVoice, MAX_CHARS, VOICES } from "../tts";
import type { Fact, NoteSpec } from "./catalogue";

export type ExpectedClaim = NoteScenario["expected"]["claims"][number];
export type Expected = NoteScenario["expected"];

const sentences = (script: string) =>
  script
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

const wordsOf = (sentence: string): Word[] =>
  sentence.split(/\s+/).map((text, i) => ({ i, text, start: i, end: i + 1 }));

/** The shape `ground` reads, built from a catalogue fact instead of a model reply. */
export function rawClaim(fact: Fact): RawClaim {
  return {
    type: fact.type,
    word_start: 0,
    word_end: 0,
    tag: "tag" in fact ? (fact.tag ?? null) : null,
    activity_id: fact.type === "date_change" ? (fact.activity ?? null) : null,
    status_value: fact.type === "status" ? fact.status : null,
    location: fact.type === "status" ? (fact.location ?? null) : null,
    delay_days: fact.type === "date_change" ? (fact.days ?? null) : null,
    spoken_date: fact.type === "date_change" ? (fact.date ?? null) : null,
    component: fact.type === "issue" ? fact.component : null,
    issue_kind: fact.type === "issue" ? fact.issue : null,
    owner_role: fact.type === "action_item" ? (fact.owner ?? null) : null,
    text: "",
  };
}

interface GroundCheck {
  ok: boolean;
  doubt: "ambiguous_span" | "negated" | null;
}

/** True when one sentence of the script says every key value in the fact. */
export function groundFact(fact: Fact, script: string, vocab: Vocab, id: string): GroundCheck {
  for (const sentence of sentences(script)) {
    const words = wordsOf(sentence);
    const raw = rawClaim(fact);
    raw.word_start = 0;
    raw.word_end = words.length - 1;
    const result = ground(raw, words, vocab, `${id}.txt`);
    if ("claim" in result) {
      // `ground` keeps an action whose owner was not spoken, with the owner cleared; the
      // catalogue asked for that owner, so the script did not say the fact it claims.
      if (fact.type === "action_item" && fact.owner && result.claim.owner_role !== fact.owner)
        continue;
      // `ground` also clears an unspoken issue kind; the catalogue named one, so check it.
      if (fact.type === "issue" && fact.issue !== "other" && result.claim.issue_kind !== fact.issue)
        continue;
      return { ok: true, doubt: result.claim.doubt };
    }
  }
  return { ok: false, doubt: null };
}

const linkedTag = (tag: string | undefined, project: Project) =>
  tag && project.byTag.has(tag) ? tag : undefined;

/** The expected claim, derived from the fact and the project, never from a Bankai run. */
function claimOf(fact: Fact, spec: NoteSpec, project: Project): ExpectedClaim {
  switch (fact.type) {
    case "status": {
      const tag = linkedTag(fact.tag, project);
      const base: ExpectedClaim = { type: "status", ...(tag ? { tag } : {}) };
      const where = fact.location ? normalizeLocation(fact.location) : null;
      // A non-confirmed claim still needs its status (and place, when spoken) in the answer.
      if (spec.expect !== "confirmed") {
        // Keep the status too: "installed at PAD-B" must not satisfy a "set at PAD-B" fact.
        if (fact.negated)
          return { ...base, value: `not ${fact.status}${where ? ` at ${where}` : ""}` };
        // Without a place there is nothing extra to require: "delivered" may be spoken as "arrived".
        return where ? { ...base, value: `${fact.status} at ${where}` } : base;
      }
      if (fact.status === "delivered")
        return { ...base, value: `delivered${where ? ` to ${where}` : ""}` };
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
        if (fact.status === "delivered") {
          if (!project.poByTag.has(fact.tag)) human.push(`no PO for ${fact.tag}`);
          // The proposal refuses an unknown delivery place, so the catalogue must escalate too.
          if (fact.location) {
            const at = normalizeLocation(fact.location);
            if (!project.locations.has(at)) human.push(`location ${at} not in project`);
          }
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

    const doubts = new Set<string>();
    spec.facts.forEach((fact, i) => {
      const check = groundFact(fact, text, vocab, spec.id);
      if (!check.ok) errors.push(`${at}fact ${i + 1} (${fact.type}) is not spoken in one sentence`);
      // A `negated` fact must come from a negated status sentence, and a positive fact must not.
      if (check.ok && fact.type === "status") {
        const grounded = check.doubt === "negated";
        if (Boolean(fact.negated) !== grounded)
          errors.push(
            `${at}fact ${i + 1} says negated=${Boolean(fact.negated)}, but the script is ${
              grounded ? "" : "not "
            }negated`,
          );
      }
      if (check.doubt) doubts.add(check.doubt);
      if (
        (fact.type === "decision" || fact.type === "action_item") &&
        !text.toLowerCase().includes(fact.phrase.toLowerCase())
      )
        errors.push(`${at}fact ${i + 1} phrase "${fact.phrase}" is not in the script`);
    });

    const assessment = assess(spec, project);
    const human = [...assessment.human, ...doubts];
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

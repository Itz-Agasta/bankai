import { beforeAll, describe, expect, test } from "bun:test";
import type { Word } from "@bankai/schemas";
import type { Transcript } from "../src/models/types";
import { basename, join } from "node:path";
import { runNotes, type NoteModelsFor } from "../src/eval/notes";
import { fakeExtractor } from "../src/models/extract";
import { fakeTranscriber } from "../src/models/speech";
import { loadProject } from "../src/project/load";
import type { Project } from "../src/project/types";
import { NOTES, type NoteSpec } from "../scripts/voice-notes/catalogue";
import {
  deriveExpected,
  groundFact,
  rawClaim,
  validateCatalogue,
} from "../scripts/voice-notes/lib";
import { vocabOf } from "../src/note/ground";

const EVAL = join(import.meta.dir, "../../../eval");

let alpha: Project;
beforeAll(async () => {
  alpha = await loadProject(join(import.meta.dir, "../../../data/projects/alpha"));
});

/** The script as Whisper would hand it over: one word per token, with timings. */
function transcriptOf(spec: NoteSpec): Transcript {
  const words: Word[] = spec.script
    .trim()
    .split(/\s+/)
    .map((text, i) => ({ i, text, start: i * 0.5, end: i * 0.5 + 0.4 }));
  return {
    words,
    segments: [{ start: 0, end: words.length * 0.5, avgLogprob: -0.1, noSpeechProb: 0.01 }],
    language: "en",
    duration: words.length * 0.5,
  };
}

const sentencesOf = (script: string) =>
  script
    .trim()
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

/** The sentence that states the fact, with its word range, so grounding is tested on that sentence. */
function sentenceFor(
  spec: NoteSpec,
  fact: NoteSpec["facts"][number],
  vocab: ReturnType<typeof vocabOf>,
): { sentence: string; word_start: number; word_end: number } {
  let offset = 0;
  for (const sentence of sentencesOf(spec.script)) {
    const words = sentence.split(/\s+/).filter(Boolean);
    if (groundFact(fact, sentence, vocab, spec.id).ok)
      return { sentence, word_start: offset, word_end: offset + words.length - 1 };
    offset += words.length;
  }
  throw new Error(`${spec.id}: no sentence states this ${fact.type} fact`);
}

/** Fake models that answer with the catalogue's own facts, so the real rules are under test. */
const modelsFor: NoteModelsFor = (audio) => {
  const id = basename(audio, ".wav");
  const spec = NOTES.find((n) => n.id === id);
  if (!spec) throw new Error(`no catalogue entry for ${id}`);
  const transcript = transcriptOf(spec);
  const vocab = vocabOf(alpha);
  // Neutral text: the transcript's own sentence, never a string built from the expected value.
  const claims = spec.facts.map((fact) => {
    const { sentence, word_start, word_end } = sentenceFor(spec, fact, vocab);
    return { ...rawClaim(fact), word_start, word_end, text: sentence };
  });
  return {
    speech: fakeTranscriber("fake-speech", { "*": transcript }),
    extract: fakeExtractor("fake-extract", { "*": { claims, names: [] } }),
  };
};

describe("voice notes", () => {
  test("the catalogue is valid against Project Alpha", () => {
    expect(validateCatalogue(NOTES, alpha)).toEqual([]);
  });

  test("a delivered fact with an unknown place cannot be confirmed", () => {
    const spec = NOTES.find((n) => n.id === "n005-gen4-delivered")!;
    const fact = spec.facts[0]!;
    const bad = NOTES.map((n) =>
      n.id === spec.id ? { ...n, facts: [{ ...fact, location: "GEN-YARD-99" }] } : n,
    );
    const errors = validateCatalogue(bad, alpha);
    expect(errors.some((e) => e.includes("location GEN-YARD-99 not in project"))).toBe(true);
    expect(errors.some((e) => e.includes("expect confirmed"))).toBe(true);
  });

  test("every note has its script, audio and expected answer on disk", async () => {
    expect(NOTES).toHaveLength(30);
    for (const spec of NOTES) {
      const txt = Bun.file(join(EVAL, "voice", `${spec.id}.txt`));
      const json = Bun.file(join(EVAL, "voice", `${spec.id}.json`));
      const wav = Bun.file(join(EVAL, "audio", `${spec.id}.wav`));
      expect(await txt.exists()).toBe(true);
      expect((await txt.text()).trim()).toBe(spec.script.trim());
      expect(await wav.exists()).toBe(true);
      expect(await json.json()).toEqual({
        id: spec.id,
        project: "alpha",
        audio: `${spec.id}.wav`,
        voice: spec.voice,
        expected: deriveExpected(spec, alpha),
      });
    }
  });

  test("the real note rules confirm, flag or escalate every note as expected", async () => {
    const result = await runNotes({
      set: EVAL,
      project: async () => alpha,
      models: modelsFor,
      plain: (name) => name,
    });
    expect(result).not.toBeNull();
    const bad = result!.cases
      .filter((c) => !c.statusCorrect || c.matched < c.expected.claims.length)
      .map(
        (c) =>
          `${c.id}: expected ${c.expected.status} (${c.expected.claims.length} claims), got ${c.actual.status} (${c.matched} matched)`,
      );
    expect(bad).toEqual([]);
    expect(result!.claimPrecision).toBe(1);
    expect(result!.claimRecall).toBe(1);
    expect(result!.fabricated).toBe(0);
  });

  test("a negated claim does not satisfy a positive expected value", async () => {
    const spec = NOTES.find((n) => n.id === "n024-gen3-fuel-polishing")!;
    const result = await runNotes({
      set: EVAL,
      project: async () => alpha,
      models: (audio) => {
        if (basename(audio, ".wav") !== spec.id) return modelsFor(audio);
        const transcript = transcriptOf(spec);
        return {
          speech: fakeTranscriber("fake-speech", { "*": transcript }),
          extract: fakeExtractor("fake-extract", {
            "*": {
              claims: [
                {
                  ...rawClaim(spec.facts[0]!),
                  word_start: 0,
                  word_end: transcript.words.length - 1,
                  text: "The fuel polishing unit is not missing.",
                },
              ],
              names: [],
            },
          }),
        };
      },
      plain: (name) => name,
    });
    const c = result!.cases.find((x) => x.id === spec.id)!;
    expect(c.matched).toBe(0);
  });
});

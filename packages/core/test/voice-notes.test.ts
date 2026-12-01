import { beforeAll, describe, expect, test } from "bun:test";
import { join } from "node:path";
import { loadProject } from "../src/project/load";
import type { Project } from "../src/project/types";
import { NOTES } from "../scripts/voice-notes/catalogue";
import { deriveExpected, validateCatalogue } from "../scripts/voice-notes/lib";

const EVAL = join(import.meta.dir, "../../../eval");

let alpha: Project;
beforeAll(async () => {
  alpha = await loadProject(join(import.meta.dir, "../../../data/projects/alpha"));
});

describe("voice notes", () => {
  test("the catalogue is valid against Project Alpha", () => {
    expect(validateCatalogue(NOTES, alpha)).toEqual([]);
  });

  test("a delivery expects the status, not the place the update drops", () => {
    const spec = NOTES.find((n) => n.id === "n005-gen4-delivered")!;
    expect(deriveExpected(spec, alpha).claims).toEqual([
      { type: "status", tag: "GEN-4", value: "delivered" },
    ]);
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
});

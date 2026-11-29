import { afterAll, describe, expect, test } from "bun:test";
import { cp, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  caseTier,
  fakeModelsFor,
  fakeNoteModelsFor,
  generatorOf,
  renderReport,
  runEval,
  tierOf,
} from "../src/eval";

const ROOT = join(import.meta.dir, "../../..");
const SET = join(ROOT, "eval/fixtures");
const PROJECTS = join(ROOT, "data/fixtures");

const temps: string[] = [];
afterAll(() => Promise.all(temps.map((d) => rm(d, { recursive: true, force: true }))));
async function copySet() {
  const set = await mkdtemp(join(tmpdir(), "bankai-tiers-"));
  temps.push(set);
  await cp(SET, set, { recursive: true });
  return set;
}
const evaluate = async (set: string) =>
  runEval({
    set,
    projectRoot: PROJECTS,
    models: await fakeModelsFor(set),
    noteModels: await fakeNoteModelsFor(set),
  });
async function edit(file: string, change: (j: Record<string, unknown>) => Record<string, unknown>) {
  await writeFile(file, JSON.stringify(change(JSON.parse(await readFile(file, "utf8")))));
}

describe("tier from the photo name", () => {
  test("prefixes pick the tier", () => {
    expect(tierOf("syn-gpt-dg1-plate.jpg")).toBe("synthetic");
    expect(tierOf("prop-dg1-plate.jpg")).toBe("props");
    expect(tierOf("nersc-pdu2-plate.jpg")).toBe("real");
  });

  test("synthetic photos name their generator", () => {
    expect(generatorOf("syn-gpt-dg1-plate.jpg")).toBe("gpt-image-2");
    expect(generatorOf("syn-nb-dg1-plate.jpg")).toBe("nano-banana-2");
    expect(generatorOf("syn-foo-x.jpg")).toBe("unknown");
    expect(generatorOf("nersc-pdu2-plate.jpg")).toBeNull();
  });

  test("one synthetic photo makes the whole case synthetic", () => {
    expect(caseTier(["nersc-ups-whole.jpg", "syn-gpt-ups-plate.jpg"])).toBe("synthetic");
    expect(caseTier(["nersc-ups-whole.jpg", "prop-ups-plate.jpg"])).toBe("props");
  });
});

describe("splits and tiers in the eval", () => {
  test("headline numbers come from the test split only", async () => {
    const set = await copySet();
    await edit(join(set, "scenarios/s002-gen3-wrong-pad.json"), (s) => ({
      ...s,
      split: "calibration",
      expected: { ...(s.expected as object), status: "confirmed" },
    }));
    const r = await evaluate(set);
    expect(r.verdictAccuracy).toBe(1);
    const cal = r.groups.find((g) => g.split === "calibration" && g.tier === "real")!;
    expect(cal.cases).toBe(1);
    expect(cal.verdictAccuracy).toBe(0);
  });

  test("no test cases reads as n/a with the calibration row still shown", async () => {
    const set = await copySet();
    for (const s of ["s001-gen3-correct", "s002-gen3-wrong-pad", "s003-cat-not-in-project"])
      await edit(join(set, `scenarios/${s}.json`), (j) => ({ ...j, split: "calibration" }));
    const r = await evaluate(set);
    expect(r.verdictAccuracy).toBeNull();
    const md = renderReport(r);
    expect(md).toContain("| Verdict accuracy | n/a |");
    expect(md).toContain("## By tier");
    expect(md).toContain("| calibration | real |");
  });

  test("a synthetic photo is scored in its own row with its generator", async () => {
    const set = await copySet();
    await cp(join(set, "photos/gen-3-plate.jpg"), join(set, "photos/syn-gpt-gen3-plate.jpg"));
    const fakes = JSON.parse(await readFile(join(set, "fake-models.json"), "utf8"));
    fakes["syn-gpt-gen3-plate.jpg"] = fakes["gen-3-plate.jpg"];
    await writeFile(join(set, "fake-models.json"), JSON.stringify(fakes));
    await edit(join(set, "scenarios/s001-gen3-correct.json"), (s) => ({
      ...s,
      photos: ["syn-gpt-gen3-plate.jpg"],
    }));
    const c = (await evaluate(set)).cases.find((x) => x.id === "s001-gen3-correct")!;
    expect(c.tier).toBe("synthetic");
    expect(c.generator).toBe("gpt-image-2");
  });
});

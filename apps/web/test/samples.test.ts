import { describe, expect, test } from "bun:test";
import { join } from "node:path";
import { SAMPLE_NOTES, SAMPLE_UNITS } from "../src/lib/samples";

const repo = join(import.meta.dir, "../../..");
const pub = (f: string) => Bun.file(join(import.meta.dir, "../public/samples", f));
const same = async (a: ReturnType<typeof Bun.file>, b: ReturnType<typeof Bun.file>) =>
  Buffer.from(await a.bytes()).equals(Buffer.from(await b.bytes()));

// A sample that drifts from its eval copy misses the replay cache and answers something unmeasured.
describe("samples are eval inputs, byte for byte", () => {
  for (const s of SAMPLE_UNITS)
    test(s.scenario, async () => {
      const sc = await Bun.file(join(repo, "eval/scenarios", `${s.scenario}.json`)).json();
      const photos = s.photos.filter((p): p is string => !!p);
      expect([...photos].sort()).toEqual([...sc.photos].sort());
      expect(s.location).toBe(sc.location);
      expect(s.components).toEqual(sc.observed_components);
      for (const p of photos)
        expect(await same(pub(p), Bun.file(join(repo, "eval/photos", p)))).toBe(true);
    });

  for (const n of SAMPLE_NOTES)
    test(n.file, async () => {
      expect(await same(pub(n.file), Bun.file(join(repo, "eval/audio", n.file)))).toBe(true);
      const said = await Bun.file(join(repo, "eval/voice", n.file.replace(".wav", ".txt"))).text();
      expect(n.said).toBe(said.trim());
    });
});

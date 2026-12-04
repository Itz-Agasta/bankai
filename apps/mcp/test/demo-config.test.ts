import { describe, expect, test } from "bun:test";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { demoConfig, demoModels } from "../src/http/demo";

describe("demo model config", () => {
  test("without a vision key the demo is replay-only on data/replay", () => {
    const c = demoConfig({ GROQ_API_KEY: "g" });
    expect(c.replayOnly).toBe(true);
    expect(c.cacheDir).toBe(resolve("data/replay"));
  });

  test("with a vision key a cache miss goes to the live models", () => {
    expect(demoConfig({ OPENROUTER_API_KEY: "k" }).replayOnly).toBe(false);
    expect(demoConfig({ GEMINI_API_KEY: "k" }).replayOnly).toBe(false);
  });

  test("BANKAI_REPLAY=1 keeps it replay-only even with keys", () => {
    expect(demoConfig({ OPENROUTER_API_KEY: "k", BANKAI_REPLAY: "1" }).replayOnly).toBe(true);
  });
});

describe("demo models", () => {
  test("a keyed demo without a Groq key transcribes from the replay cache only", async () => {
    const empty = await mkdtemp(join(tmpdir(), "bankai-empty-cache-"));
    try {
      const m = demoModels(demoConfig({ OPENROUTER_API_KEY: "k", BANKAI_CACHE_DIR: empty }));
      const e = (await m.speech!.transcribe(new Uint8Array([1, 2, 3]), "").catch((x) => x)) as {
        detail?: string;
      };
      // Both speech models miss the cache; neither tries Groq.
      expect(e.detail?.match(/not in replay cache/g)).toHaveLength(2);
    } finally {
      await rm(empty, { recursive: true, force: true });
    }
  });
});

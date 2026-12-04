import { describe, expect, test } from "bun:test";
import { resolve } from "node:path";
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
  test("a keyed demo without a Groq key still answers recorded notes", () => {
    expect(demoModels(demoConfig({ OPENROUTER_API_KEY: "k" })).speech).toBeDefined();
  });
});

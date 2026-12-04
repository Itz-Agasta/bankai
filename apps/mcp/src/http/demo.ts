import { liveModels, modelConfig, type ModelConfig, type Models } from "@bankai/core";
import { cp, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { basename, join, resolve } from "node:path";

/** A throwaway copy of the project without its `.bankai` state, so the pristine one is never written. */
export async function demoCopy(projectDir: string): Promise<string> {
  const src = resolve(projectDir);
  // Keep the folder name: it is the project's name.
  const parent = await mkdtemp(join(tmpdir(), "bankai-demo-"));
  const dest = join(parent, basename(src));
  try {
    await cp(src, dest, {
      recursive: true,
      filter: (p) => !p.slice(src.length).split(/[\\/]/).includes(".bankai"),
    });
  } catch (e) {
    await rm(parent, { recursive: true, force: true });
    throw e;
  }
  return dest;
}

/** The committed replay cache first; a miss goes live when a vision key is set. process.env is left alone. */
export function demoConfig(env: Record<string, string | undefined> = process.env): ModelConfig {
  const cacheDir = resolve(env.BANKAI_CACHE_DIR || "data/replay");
  const live = env.BANKAI_REPLAY !== "1" && Boolean(env.OPENROUTER_API_KEY || env.GEMINI_API_KEY);
  return modelConfig({ ...env, BANKAI_REPLAY: live ? undefined : "1", BANKAI_CACHE_DIR: cacheDir });
}

/** Without a Groq key, notes still answer from the replay cache. */
export function demoModels(cfg: ModelConfig): Models {
  const models = liveModels(cfg);
  return models.speech
    ? models
    : { ...models, speech: liveModels({ ...cfg, replayOnly: true }).speech };
}

export const DEMO_MISS = "demo answers the sample photos and notes only";

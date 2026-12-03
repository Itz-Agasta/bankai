import { generateText, Output, type LanguageModel } from "ai";
import sharp from "sharp";
import { z } from "zod";
import { CHOOSE_PROMPT, COMPONENTS_PROMPT, LOCATE_PROMPT, READ_PROMPT } from "../perceive/prompts";
import { costUsd } from "./config";
import type { Fields, Located, Metered, VisionModel } from "./types";

// Model-facing schemas: plain objects, no refine/default/transform (Gemini-safe).
const LocateOut = z.object({
  plate: z.nullable(
    z.object({ ymin: z.number(), xmin: z.number(), ymax: z.number(), xmax: z.number() }),
  ),
  tags: z.array(z.string()),
});
const text = z.nullable(z.string());
const ReadOut = z.object({
  manufacturer: text,
  model: text,
  serial: text,
  tag: text,
  voltage: text,
  kva: text,
  kw: text,
  phase: text,
  frequency: text,
});

// Past this the fallback model gets its turn; a healthy read answers in under 10 s.
const CALL_TIMEOUT_MS = 20_000;

/**
 * Gemini 3.8 Flash answers 2-6x slower when sent a responseSchema (Google regression since
 * 2026-11-23). JSON mode with the schema in the prompt answers the same, and the AI SDK still
 * validates the reply against the zod schema. Low thinking: reading a plate needs little.
 */
export function jsonMode(schema: z.ZodType) {
  return {
    shape: `\nReply with only a JSON object matching this JSON Schema: ${JSON.stringify(z.toJSONSchema(schema))}`,
    providerOptions: {
      google: { structuredOutputs: false, thinkingConfig: { thinkingLevel: "low" } },
      openrouter: { reasoning: { effort: "low" } },
    },
  };
}

const mediaType = (img: Uint8Array) =>
  img[0] === 0x89 ? "image/png" : img[0] === 0x52 && img[8] === 0x57 ? "image/webp" : "image/jpeg";

/** Any AI SDK language model with image input, as a VisionModel. */
export function aiVision(id: string, model: LanguageModel): VisionModel {
  async function ask<S extends z.ZodType>(
    prompt: string,
    schema: S,
    img: Uint8Array,
  ): Promise<Metered<z.infer<S>>> {
    const started = performance.now();
    const { shape, providerOptions } = jsonMode(schema);
    const r = await generateText({
      model,
      temperature: 0,
      // A hung call must fail so withFallback can switch models.
      timeout: CALL_TIMEOUT_MS,
      // A plate read is under 300 tokens; uncapped, OpenRouter reserves the full window against credit.
      maxOutputTokens: 1024,
      output: Output.object({ schema }),
      providerOptions,
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: prompt + shape },
            { type: "file", data: img, mediaType: mediaType(img) },
          ],
        },
      ],
    });
    const ms = Math.round(performance.now() - started);
    const usd = costUsd(id, r.usage.inputTokens, r.usage.outputTokens);
    return { value: r.output as z.infer<S>, cost: { model: id, ms, usd } };
  }

  return {
    id,
    async locate(img) {
      const r = await ask(LOCATE_PROMPT, LocateOut, img);
      const { width = 0, height = 0 } = await sharp(img).metadata();
      const b = r.value.plate;
      const plate: Located["plate"] = b
        ? {
            x: Math.round((b.xmin / 1000) * width),
            y: Math.round((b.ymin / 1000) * height),
            w: Math.round(((b.xmax - b.xmin) / 1000) * width),
            h: Math.round(((b.ymax - b.ymin) / 1000) * height),
          }
        : null;
      const tags = r.value.tags.map((t) => t.trim()).filter((t) => t.length > 0);
      return { value: { plate, tags }, cost: r.cost };
    },
    async read(img) {
      const r = await ask(READ_PROMPT, ReadOut, img);
      const fields: Fields = {};
      for (const [k, v] of Object.entries(r.value)) if (v) fields[k as keyof Fields] = v;
      return { value: fields, cost: r.cost };
    },
    async components(img, candidates) {
      if (candidates.length === 0) return { value: [], cost: { model: id, ms: 0, usd: 0 } };
      const schema = z.object({ seen: z.array(z.enum(candidates as [string, ...string[]])) });
      const prompt = `${COMPONENTS_PROMPT}\nItems: ${JSON.stringify(candidates)}`;
      const r = await ask(prompt, schema, img);
      return { value: [...new Set(r.value.seen)], cost: r.cost };
    },
    async choose(img, questions) {
      const schema = z.object({
        answers: z.array(z.object({ field: z.string(), value: z.nullable(z.string()) })),
      });
      const prompt = `${CHOOSE_PROMPT}\nFields: ${JSON.stringify(questions)}`;
      const r = await ask(prompt, schema, img);
      const fields: Fields = {};
      const count = (f: string) => r.value.answers.filter((x) => x.field === f).length;
      for (const a of r.value.answers) {
        if (count(a.field) > 1) continue; // two answers for one field: unclear, not a pick
        const q = questions.find((x) => x.field === a.field);
        if (q && a.value !== null && q.options.includes(a.value)) fields[q.field] = a.value;
      }
      return { value: fields, cost: r.cost };
    },
  };
}

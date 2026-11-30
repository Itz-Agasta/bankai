// Synthetic test voices only (Track 02 privacy rule): Groq Orpheus TTS, never a real recording.
// Docs: https://console.groq.com/docs/text-to-speech/orpheus (read 2026-11-16).
export const VOICES = ["autumn", "diana", "hannah", "austin", "daniel", "troy"] as const;
export type Voice = (typeof VOICES)[number];
export const MAX_CHARS = 200;
const MODEL = "canopylabs/orpheus-v1-english";

export const isVoice = (v: string): v is Voice => (VOICES as readonly string[]).includes(v);

/** Synthesize one script with Groq Orpheus. Retries 429/5xx; never retries a bad request. */
export async function synthesize(input: string, voice: Voice): Promise<Uint8Array> {
  const text = input.trim();
  if (!text) throw new Error("script is empty");
  if (text.length > MAX_CHARS)
    throw new Error(`${text.length} characters, Orpheus takes at most ${MAX_CHARS}`);
  const key = process.env.GROQ_API_KEY;
  if (!key) throw new Error("GROQ_API_KEY is not set");

  let last = "Groq TTS failed";
  for (let attempt = 0; attempt < 5; attempt++) {
    const res = await fetch("https://api.groq.com/openai/v1/audio/speech", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: MODEL,
        input: text,
        voice,
        response_format: "wav",
      }),
    });
    if (res.ok) return new Uint8Array(await res.arrayBuffer());
    last = `Groq TTS ${res.status}: ${await res.text()}`;
    if (res.status !== 429 && res.status < 500) break;
    // The Orpheus limit is 10 requests a minute: a short backoff just burns the next try.
    const retryAfter = Number(res.headers.get("retry-after"));
    const wait =
      Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter * 1000 : 10_000 * 2 ** attempt;
    // Do not sleep after the last attempt: there is no next try to wait for.
    if (attempt < 4) await Bun.sleep(wait);
  }
  throw new Error(last);
}

if (import.meta.main) {
  const [script, out, voice = "troy"] = process.argv.slice(2);
  if (!script || !out) {
    console.error(`usage: tts <script.txt> <out.wav> [voice: ${VOICES.join("|")}]`);
    process.exit(2);
  }
  if (!isVoice(voice)) {
    console.error(`unknown voice ${voice}; one of ${VOICES.join(", ")}`);
    process.exit(2);
  }
  if (!(await Bun.file(script).exists())) {
    console.error(`${script}: not found`);
    process.exit(2);
  }
  const input = (await Bun.file(script).text()).trim();
  if (input.length > MAX_CHARS) {
    console.error(`${script}: ${input.length} characters, Orpheus takes at most ${MAX_CHARS}`);
    process.exit(2);
  }
  let bytes: Uint8Array;
  try {
    bytes = await synthesize(input, voice);
  } catch (e) {
    console.error((e as Error).message);
    process.exit(1);
  }
  await Bun.write(out, bytes);
  // $22 per 1M characters (groq.com/pricing, 2026-11-16).
  const usd = ((input.length * 22) / 1e6).toFixed(5);
  console.log(`${out}: ${bytes.length} bytes, ${input.length} chars, ~$${usd}`);
}

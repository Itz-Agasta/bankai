import { loadProject } from "@bankai/core";
import { mkdir } from "node:fs/promises";
import { join, resolve } from "node:path";
import { NOTES } from "./voice-notes/catalogue";
import { deriveExpected, estimateCost, formatClaims, validateCatalogue } from "./voice-notes/lib";
import { synthesize } from "./tts";

const ROOT = join(import.meta.dir, "../../..");

interface Options {
  project: string;
  projectDir: string;
  out: string;
  dryRun: boolean;
  force: boolean;
  only: string[] | null;
}

const USAGE = `usage: voice-notes [options]

  --project <name>       project folder under --project-dir (default: alpha)
  --project-dir <dir>    project root (default: data/projects)
  --out <dir>            output set (default: eval)
  --only <id,id>         only these note ids
  --dry-run              validate and print, write nothing, call no model
  --force                regenerate audio even when the .wav already exists
  --help                 show this text

Writes <out>/voice/<id>.txt and .json, and <out>/audio/<id>.wav.
Reads GROQ_API_KEY from the environment (Bun also loads .env).`;

function parseArgs(argv: string[]): Options {
  const opts: Options = {
    project: "alpha",
    projectDir: "data/projects",
    out: "eval",
    dryRun: false,
    force: false,
    only: null,
  };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]!;
    const [flag, inline] = arg.includes("=") ? arg.split(/=(.*)/s, 2) : [arg, undefined];
    const value = () => {
      if (inline !== undefined) return inline;
      const next = argv[++i];
      if (!next) {
        console.error(`${flag}: needs a value`);
        process.exit(2);
      }
      return next;
    };
    switch (flag) {
      case "--project":
        opts.project = value();
        break;
      case "--project-dir":
        opts.projectDir = value();
        break;
      case "--out":
        opts.out = value();
        break;
      case "--only":
        opts.only = value()
          .split(",")
          .map((id) => id.trim())
          .filter(Boolean);
        break;
      case "--dry-run":
        opts.dryRun = true;
        break;
      case "--force":
        opts.force = true;
        break;
      case "--help":
      case "-h":
        console.log(USAGE);
        process.exit(0);
      default:
        console.error(`unknown option ${arg}\n\n${USAGE}`);
        process.exit(2);
    }
  }
  return opts;
}

const opts = parseArgs(process.argv.slice(2));
const projectPath = join(ROOT, opts.projectDir, opts.project);
const project = await loadProject(projectPath).catch((e: Error) => {
  console.error(`${projectPath}: ${e.message}`);
  process.exit(2);
});

const errors = validateCatalogue(NOTES, project);
if (errors.length) {
  for (const error of errors) console.error(error);
  process.exit(1);
}

const specs = opts.only ? NOTES.filter((note) => opts.only!.includes(note.id)) : NOTES;
if (opts.only) {
  const known = new Set(NOTES.map((note) => note.id));
  const missing = opts.only.filter((id) => !known.has(id));
  if (missing.length) {
    console.error(`unknown note id(s): ${missing.join(", ")}`);
    process.exit(2);
  }
}

const chars = specs.reduce((sum, spec) => sum + spec.script.trim().length, 0);
const cost = estimateCost(specs);
console.log(
  `${specs.length} note${specs.length === 1 ? "" : "s"}, ${chars} characters, ~$${cost.toFixed(5)}`,
);

if (opts.dryRun) {
  console.log(
    `${"id".padEnd(32)} ${"voice".padEnd(7)} ${"expect".padEnd(11)} ${"chars".padStart(5)}  claims`,
  );
  for (const spec of specs) {
    const expected = deriveExpected(spec, project);
    console.log(
      `${spec.id.padEnd(32)} ${spec.voice.padEnd(7)} ${spec.expect.padEnd(11)} ${String(
        spec.script.trim().length,
      ).padStart(5)}  ${formatClaims(expected.claims)}`,
    );
  }
  if (specs.length === 1) {
    const spec = specs[0]!;
    console.log(
      `\n${JSON.stringify(
        {
          id: spec.id,
          project: opts.project,
          audio: `${spec.id}.wav`,
          voice: spec.voice,
          expected: deriveExpected(spec, project),
        },
        null,
        2,
      )}`,
    );
  }
  console.log("\ndry run: nothing written, no model called");
  process.exit(0);
}

// An absolute --out must stay absolute; `join` would quietly nest it under the repo.
const outRoot = resolve(ROOT, opts.out);
const voiceDir = join(outRoot, "voice");
const audioDir = join(outRoot, "audio");
await mkdir(voiceDir, { recursive: true });
await mkdir(audioDir, { recursive: true });

interface Pending {
  generate: boolean;
  why: "force" | "new" | "script" | "voice" | null;
  oldVoice: string | null;
}

const pending = new Map<string, Pending>();
for (const spec of specs) {
  const script = spec.script.trim();
  const txtPath = join(voiceDir, `${spec.id}.txt`);
  const jsonPath = join(voiceDir, `${spec.id}.json`);
  const wavPath = join(audioDir, `${spec.id}.wav`);
  const oldTxt = (await Bun.file(txtPath).exists())
    ? (await Bun.file(txtPath).text()).trim()
    : null;
  const oldScenario = (await Bun.file(jsonPath).exists())
    ? await Bun.file(jsonPath)
        .json()
        .catch(() => null)
    : null;
  const oldVoice = typeof oldScenario?.voice === "string" ? oldScenario.voice : null;
  const hasAudio = await Bun.file(wavPath).exists();
  const scriptChanged = oldTxt === null || oldTxt !== script;
  const voiceChanged = oldVoice !== null && oldVoice !== spec.voice;
  const generate = opts.force || !hasAudio || scriptChanged || voiceChanged;
  // Old audio must not be scored against a rewritten script or a different voice.
  const why = opts.force ? "force" : !hasAudio ? "new" : voiceChanged ? "voice" : "script";
  pending.set(spec.id, { generate, why: generate ? why : null, oldVoice });
}

// Without a key every note would otherwise pace out 6.5 s before failing.
if (!process.env.GROQ_API_KEY && [...pending.values()].some((p) => p.generate)) {
  console.error("GROQ_API_KEY is not set: cannot record new or changed notes");
  process.exit(1);
}

let generated = 0;
let skipped = 0;
const failures: string[] = [];
// Orpheus allows 10 requests a minute; keep the batch under that instead of collecting 429s.
const TTS_GAP_MS = 6500;
let lastTts = 0;

for (const spec of specs) {
  const txtPath = join(voiceDir, `${spec.id}.txt`);
  const jsonPath = join(voiceDir, `${spec.id}.json`);
  const wavPath = join(audioDir, `${spec.id}.wav`);
  const script = spec.script.trim();
  const p = pending.get(spec.id)!;

  if (p.generate) {
    if (p.why === "script") console.warn(`${spec.id}: script changed; re-recording audio`);
    if (p.why === "voice" && p.oldVoice)
      console.warn(`${spec.id}: voice changed ${p.oldVoice} -> ${spec.voice}; re-recording audio`);
    try {
      const wait = lastTts + TTS_GAP_MS - Date.now();
      if (wait > 0) await Bun.sleep(wait);
      lastTts = Date.now();
      const bytes = await synthesize(script, spec.voice);
      await Bun.write(wavPath, bytes);
      generated++;
    } catch (e) {
      // Leave the old .txt/.json in place, so a failed recording never splits the trio.
      failures.push(`${spec.id}: ${(e as Error).message}`);
      console.error(`${spec.id}: ${(e as Error).message}`);
      continue;
    }
  } else {
    skipped++;
  }

  await Bun.write(txtPath, `${script}\n`);
  const scenario = {
    id: spec.id,
    project: opts.project,
    audio: `${spec.id}.wav`,
    voice: spec.voice,
    expected: deriveExpected(spec, project),
  };
  await Bun.write(jsonPath, `${JSON.stringify(scenario, null, 2)}\n`);
  console.log(
    `${spec.id.padEnd(32)} ${spec.voice.padEnd(7)} ${p.generate ? "new " : "kept"}  ${spec.expect}`,
  );
}

console.log(
  `\n${specs.length} notes: ${generated} audio generated, ${skipped} kept, ${
    failures.length
  } failed`,
);
if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}
console.log(`next: bun packages/core/scripts/validate-eval.ts ${opts.out} ${opts.projectDir}`);

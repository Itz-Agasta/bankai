import { NoteScenario, PhotoLabel, Scenario } from "@bankai/schemas";
import { existsSync } from "node:fs";
import { basename, join, relative, resolve } from "node:path";
import type { z } from "zod";
import sharp from "sharp";
import { hasMetadata } from "../src/perceive/exif";
import { isPhoto, listFiles } from "./photos";

const ROOT = join(import.meta.dir, "../../..");
// Usage: validate-eval [set] [projects]; defaults to the real dataset.
const SET = process.argv[2] ?? "eval";
const PROJECTS = process.argv[3] ?? "data/projects";
// `resolve` honors an absolute path, which `join(ROOT, ...)` would nest under the repo.
const SETROOT = resolve(ROOT, SET);
const PROJECTSROOT = resolve(ROOT, PROJECTS);
const PHOTOS = join(SETROOT, "photos");
// A typo in the set name must fail, not validate an empty dataset.
for (const sub of ["photos", "labels", "scenarios"]) {
  if (!existsSync(join(SETROOT, sub))) {
    console.error(`${SET}/${sub}: folder missing (is the set path right?)`);
    process.exit(1);
  }
}
const errors: string[] = [];
const rel = (p: string) => relative(ROOT, p);

async function check<T>(dir: string, schema: z.ZodType<T>, verify: (file: string, v: T) => void) {
  let n = 0;
  for (const file of await listFiles(dir)) {
    if (!file.endsWith(".json")) {
      errors.push(`${rel(file)}: only .json files belong here`);
      continue;
    }
    let raw: unknown;
    try {
      raw = JSON.parse(await Bun.file(file).text());
    } catch (e) {
      errors.push(`${rel(file)}: not valid JSON: ${(e as Error).message}`);
      continue;
    }
    const r = schema.safeParse(raw);
    if (!r.success) {
      const issue = r.error.issues[0];
      errors.push(`${rel(file)}: ${issue?.path.join(".") || "file"}: ${issue?.message}`);
      continue;
    }
    // Templates show the format; their photos and projects need not exist.
    if (basename(file) === "_template.json") continue;
    verify(file, r.data);
    n++;
  }
  return n;
}

// References are bare names inside one folder, so "../" cannot point outside it.
const bareName = (file: string, what: string, name: string) => {
  const ok = name === basename(name) && name !== "." && name !== "..";
  if (!ok) errors.push(`${rel(file)}: ${what} "${name}" must be a plain name, no folders`);
  return ok;
};

const needPhoto = (file: string, photo: string) => {
  if (!bareName(file, "photo", photo)) return;
  if (!existsSync(join(PHOTOS, photo)))
    errors.push(`${rel(file)}: photo ${SET}/photos/${photo} not found`);
};

// Ratings are labelled as the printed number without its unit: "415", "415/240", "2000".
const RATING_FIELDS = ["voltage", "kva", "kw", "phase", "frequency"] as const;
const RATING = /^\d+(\.\d+)?(\/\d+(\.\d+)?)*$/;

// Photos used together in a scenario are one unit, and one unit never straddles splits.
const splitOf = new Map<string, string>();
const labels = await check(join(SETROOT, "labels"), PhotoLabel, (file, l) => {
  needPhoto(file, l.photo);
  splitOf.set(l.photo, l.split);
  for (const f of RATING_FIELDS) {
    const v = l.fields[f];
    if (v !== undefined && v !== "unreadable" && !RATING.test(v)) {
      errors.push(`${rel(file)}: fields.${f} "${v}" must be the number only, without the unit`);
    }
  }
  const stem = l.photo.replace(/\.[^.]+$/, "");
  if (basename(file, ".json") !== stem) errors.push(`${rel(file)}: name the file ${stem}.json`);
});

const scenarios = await check(join(SETROOT, "scenarios"), Scenario, (file, s) => {
  s.photos.forEach((p) => needPhoto(file, p));
  for (const p of s.photos) {
    const split = splitOf.get(p);
    if (split && split !== s.split)
      errors.push(`${rel(file)}: split ${s.split}, but ${p} is labelled ${split}`);
  }
  if (basename(file, ".json") !== s.id) errors.push(`${rel(file)}: name the file ${s.id}.json`);
  if (bareName(file, "project", s.project) && !existsSync(join(PROJECTSROOT, s.project))) {
    errors.push(`${rel(file)}: project ${PROJECTS}/${s.project} not found`);
  }
});

// Voice notes are optional: voice/nNNN-*.json, its .txt script and audio/<name>.
let notes = 0;
for (const file of await listFiles(join(SETROOT, "voice"))) {
  const name = basename(file);
  if (name === "fake-notes.json" || name.endsWith(".txt")) continue;
  if (!/^n\d{3}-.+\.json$/.test(name)) {
    errors.push(
      `${rel(file)}: voice/ holds nNNN-<name>.json scenarios and their .txt scripts only`,
    );
    continue;
  }
  const r = NoteScenario.safeParse(
    await Bun.file(file)
      .json()
      .catch(() => null),
  );
  if (!r.success) {
    const issue = r.error.issues[0];
    errors.push(`${rel(file)}: ${issue?.path.join(".") || "file"}: ${issue?.message}`);
    continue;
  }
  const s = r.data;
  if (!bareName(file, "id", s.id)) continue;
  if (basename(file, ".json") !== s.id) errors.push(`${rel(file)}: name the file ${s.id}.json`);
  const script = join(SETROOT, "voice", `${s.id}.txt`);
  if (!existsSync(script)) errors.push(`${rel(file)}: script ${SET}/voice/${s.id}.txt not found`);
  else if ((await Bun.file(script).text()).trim().length > 200)
    errors.push(`${rel(script)}: over 200 characters, the TTS limit`);
  if (bareName(file, "audio", s.audio) && !existsSync(join(SETROOT, "audio", s.audio)))
    errors.push(`${rel(file)}: audio ${SET}/audio/${s.audio} not found`);
  if (bareName(file, "project", s.project) && !existsSync(join(PROJECTSROOT, s.project)))
    errors.push(`${rel(file)}: project ${PROJECTS}/${s.project} not found`);
  notes++;
}

let photos = 0;
for (const file of await listFiles(PHOTOS)) {
  if (!isPhoto(file)) {
    errors.push(`${rel(file)}: not a JPEG or PNG; export it as JPEG`);
  } else {
    const bytes = await Bun.file(file).bytes();
    const format = await sharp(bytes)
      .metadata()
      .then((m) => m.format)
      .catch(() => null);
    if (format !== "jpeg" && format !== "png")
      errors.push(`${rel(file)}: not a readable JPEG or PNG`);
    else if (hasMetadata(bytes))
      errors.push(
        `${rel(file)}: has photo metadata (EXIF, XMP or IPTC), run just strip-exif ${SET}/photos`,
      );
  }
  photos++;
}

if (errors.length) {
  for (const e of errors) console.error(e);
  process.exit(1);
}
console.log(`OK ${labels} labels, ${scenarios} scenarios, ${photos} photos, ${notes} voice notes`);

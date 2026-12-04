import { afterAll, expect, test } from "bun:test";
import { chmod, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

const ROOT = join(import.meta.dir, "../../..");
const temps: string[] = [];
afterAll(() => Promise.all(temps.map((d) => rm(d, { recursive: true, force: true }))));

/** Run a just recipe with a stub `bun` that records the argv it was given. */
async function justRun(recipe: string, args: string[]) {
  const dir = await mkdtemp(join(tmpdir(), "bankai-just-"));
  temps.push(dir);
  const stub = join(dir, "bun");
  await writeFile(stub, '#!/usr/bin/env bash\nprintf "%s\\n" "$@"\n');
  await chmod(stub, 0o755);
  const proc = Bun.spawn(["just", recipe, ...args], {
    cwd: ROOT,
    env: { ...process.env, PATH: `${dir}:${process.env.PATH ?? ""}`, NO_COLOR: "1" },
    stdout: "pipe",
    stderr: "pipe",
  });
  const [out, err, code] = await Promise.all([
    new Response(proc.stdout).text(),
    new Response(proc.stderr).text(),
    proc.exited,
  ]);
  return { out: out.trim(), err, code };
}

async function justArgv(recipe: string, args: string[]) {
  const { out, err, code } = await justRun(recipe, args);
  if (code !== 0) throw new Error(`just ${recipe} failed: ${err}`);
  return out.split("\n").filter(Boolean);
}

test("just serve accepts project= and port= arguments", async () => {
  expect(await justArgv("serve", ["project=data/projects/beta", "port=9000"])).toEqual([
    "apps/cli/src/main.ts",
    "serve",
    "--project",
    "data/projects/beta",
    "--port",
    "9000",
  ]);
});

test("just demo forwards project= and port= and adds --demo", async () => {
  expect(await justArgv("demo", ["project=data/projects/beta", "port=9000"])).toEqual([
    "apps/cli/src/main.ts",
    "serve",
    "--project",
    "data/projects/beta",
    "--port",
    "9000",
    "--demo",
  ]);
});

test("just serve still accepts positional arguments", async () => {
  expect(await justArgv("serve", ["data/projects/beta", "9000"])).toEqual([
    "apps/cli/src/main.ts",
    "serve",
    "--project",
    "data/projects/beta",
    "--port",
    "9000",
  ]);
});

test("just serve rejects a third positional argument", async () => {
  const { err, code } = await justRun("serve", ["data/projects/beta", "9000", "extra"]);
  expect(code).toBe(2);
  expect(err).toContain("too many arguments");
});

test("just serve rejects empty project= and port= values", async () => {
  for (const arg of ["project=", "port="]) {
    const { err, code } = await justRun("serve", [arg]);
    expect(code).toBe(2);
    expect(err).toContain("must not be empty");
  }
});

test("just demo rejects a third positional argument", async () => {
  const { err, code } = await justRun("demo", ["data/projects/beta", "9000", "extra"]);
  expect(code).toBe(2);
  expect(err).toContain("too many arguments");
});

test("just demo rejects empty project= and port= values", async () => {
  for (const arg of ["project=", "port="]) {
    const { err, code } = await justRun("demo", [arg]);
    expect(code).toBe(2);
    expect(err).toContain("must not be empty");
  }
});

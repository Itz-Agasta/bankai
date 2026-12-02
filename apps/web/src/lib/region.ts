import type { Citation, Verdict } from "@bankai/schemas";

export interface PhotoRef {
  file: string;
  box: { x: number; y: number; w: number; h: number } | null;
}

export function parsePhotoRef(ref: string): PhotoRef {
  const [file = ref, region = ""] = ref.split("#");
  const m = /^bbox\((\d+),(\d+),(\d+),(\d+)\)$/.exec(region);
  return { file, box: m ? { x: +m[1]!, y: +m[2]!, w: +m[3]!, h: +m[4]! } : null };
}

export function firstPhoto(v: Verdict): PhotoRef | null {
  const c = v.checks.flatMap((k) => k.citations).find((x: Citation) => x.kind === "photo_region");
  return c ? parsePhotoRef(c.ref) : null;
}

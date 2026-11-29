/** Where a photo came from, read off its file name so a label can't claim otherwise. */
export type Tier = "real" | "synthetic" | "props";

const GENERATORS: Record<string, string> = { gpt: "gpt-image-2", nb: "nano-banana-2" };

export function tierOf(photo: string): Tier {
  if (photo.startsWith("syn-")) return "synthetic";
  if (photo.startsWith("prop-")) return "props";
  return "real";
}

export function generatorOf(photo: string): string | null {
  if (tierOf(photo) !== "synthetic") return null;
  return GENERATORS[photo.split("-")[1] ?? ""] ?? "unknown";
}

/** A case is only as real as its least real photo. */
export function caseTier(photos: string[]): Tier {
  const tiers = photos.map(tierOf);
  if (tiers.includes("synthetic")) return "synthetic";
  if (tiers.includes("props")) return "props";
  return "real";
}

/** The generator behind a case's synthetic photos; mixed generators read as "mixed". */
export function caseGenerator(photos: string[]): string | null {
  const gens = [...new Set(photos.map(generatorOf).filter((g) => g !== null))];
  return gens.length === 0 ? null : gens.length === 1 ? gens[0]! : "mixed";
}

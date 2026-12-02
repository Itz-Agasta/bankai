import type { Word } from "@bankai/schemas";

export function spanSeconds(ref: string): [number, number] | null {
  const m = /@([\d.]+)-([\d.]+)$/.exec(ref);
  return m ? [Number(m[1]), Number(m[2])] : null;
}

export function wordsInSpan(words: Word[], [start, end]: [number, number]): Word[] {
  return words.filter((w) => w.start >= start - 0.05 && w.end <= end + 0.05);
}

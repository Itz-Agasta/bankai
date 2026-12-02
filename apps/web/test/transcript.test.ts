import { expect, test } from "bun:test";
import { spanSeconds, wordsInSpan } from "../src/lib/transcript";

const words = [
  { i: 0, text: "walking", start: 0, end: 0.5 },
  { i: 1, text: "CH-2", start: 3.0, end: 3.4 },
  { i: 2, text: "slips", start: 3.5, end: 4.0 },
  { i: 3, text: "crane", start: 8.0, end: 8.4 },
];

test("spanSeconds parses audio refs", () => {
  expect(spanSeconds("abc.webm@3.0-4.0")).toEqual([3, 4]);
  expect(spanSeconds("bad")).toBeNull();
});

test("wordsInSpan picks words inside the span", () => {
  expect(wordsInSpan(words, [3, 4]).map((w) => w.i)).toEqual([1, 2]);
});

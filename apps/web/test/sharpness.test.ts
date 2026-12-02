import { expect, test } from "bun:test";
import { sharpness } from "../src/lib/sharpness";

function img(w: number, h: number, f: (x: number, y: number) => number) {
  const data = new Uint8ClampedArray(w * h * 4);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const v = f(x, y);
      data.set([v, v, v, 255], (y * w + x) * 4);
    }
  return { data, width: w, height: h };
}

function blur(src: ReturnType<typeof img>) {
  const { width: w, height: h, data } = src;
  return img(w, h, (x, y) => {
    let s = 0;
    let n = 0;
    for (let dy = -2; dy <= 2; dy++)
      for (let dx = -2; dx <= 2; dx++) {
        const xx = Math.min(w - 1, Math.max(0, x + dx));
        const yy = Math.min(h - 1, Math.max(0, y + dy));
        s += data[(yy * w + xx) * 4]!;
        n++;
      }
    return s / n;
  });
}

test("flat image scores 0", () => {
  expect(sharpness(img(32, 32, () => 128))).toBe(0);
});

test("checkerboard scores higher than its blurred copy", () => {
  const sharp = img(32, 32, (x, y) => (((x >> 2) + (y >> 2)) % 2 ? 255 : 0));
  expect(sharpness(sharp)).toBeGreaterThan(sharpness(blur(sharp)));
});

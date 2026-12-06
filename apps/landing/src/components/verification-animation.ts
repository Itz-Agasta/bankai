import {
  type Point,
  amber,
  composition,
  dim,
  dot,
  emerge,
  fill,
  fixed,
  green,
  group,
  ink,
  layer,
  mint,
  path,
  position,
  rect,
  scalar,
  steel,
  stroke,
  trim,
} from "./walkthrough-lottie";

export const verificationFrames = { match: 66, compare: 148, verdict: 228 } as const;

function generator() {
  const front: Point[] = [
    [0, 23],
    [192, 23],
    [192, 115],
    [0, 115],
  ];
  const top: Point[] = [
    [0, 23],
    [29, 0],
    [221, 0],
    [192, 23],
  ];
  const end: Point[] = [
    [192, 23],
    [221, 0],
    [221, 92],
    [192, 115],
  ];

  return [
    group(path(top, true), stroke(mint, 1.4), fill(steel)),
    group(path(end, true), stroke(mint, 1.4), fill(steel)),
    group(path(front, true), stroke(mint, 1.4), fill(ink)),
    group(
      rect(12, 35, 59, 69, 2),
      rect(78, 35, 50, 69, 2),
      rect(135, 35, 45, 69, 2),
      path([
        [20, 16],
        [178, 16],
        [190, 7],
      ]),
      path([
        [202, 26],
        [202, 96],
        [212, 88],
        [212, 18],
      ]),
      path([
        [1, 123],
        [191, 123],
        [221, 100],
      ]),
      stroke(dim, 1.4),
    ),
    group(
      ...Array.from({ length: 11 }, (_, i) =>
        path([
          [21, 43 + i * 5],
          [62, 43 + i * 5],
        ]),
      ),
      ...Array.from({ length: 7 }, (_, i) =>
        path([
          [145 + i * 4, 45],
          [145 + i * 4, 85],
        ]),
      ),
      path([
        [85, 84],
        [91, 84],
      ]),
      path([
        [89, 94],
        [118, 94],
      ]),
      stroke(dim, 1.7),
    ),
    group(rect(79, 64, 53, 19, 2), stroke(dim), fill(steel)),
  ].reverse();
}

function equipmentTag() {
  return [
    group(rect(0, 0, 53, 19, 2), stroke(green), fill([0.04, 0.21, 0.13, 1])),
    group(
      path([
        [14, 6],
        [9, 6],
        [9, 13],
        [14, 13],
        [14, 10],
        [12, 10],
      ]),
      path([
        [22, 6],
        [17, 6],
        [17, 13],
        [22, 13],
      ]),
      path([
        [17, 9.5],
        [21, 9.5],
      ]),
      path([
        [25, 13],
        [25, 6],
        [31, 13],
        [31, 6],
      ]),
      path([
        [34, 9.5],
        [39, 9.5],
      ]),
      path([
        [42, 8],
        [45, 6],
        [45, 13],
      ]),
      stroke(green, 1.2),
    ),
  ].reverse();
}

function drawing() {
  return [
    group(rect(324, 64, 164, 142, 4), stroke(dim, 1.4), fill(ink)),
    group(
      rect(338, 107, 136, 72),
      path([
        [338, 131],
        [474, 131],
      ]),
      path([
        [372, 107],
        [372, 179],
      ]),
      path([
        [406, 107],
        [406, 179],
      ]),
      path([
        [440, 107],
        [440, 179],
      ]),
      path([
        [338, 155],
        [474, 155],
      ]),
      path([
        [338, 190],
        [412, 190],
      ]),
      path([
        [432, 190],
        [475, 190],
      ]),
      stroke(dim),
    ),
    group(
      path([
        [351, 161],
        [351, 141],
        [393, 141],
        [393, 117],
        [453, 117],
      ]),
      stroke(mint, 2),
    ),
    group(rect(443, 138, 20, 29, 2), stroke(green, 1.8), fill(green, 13)),
    group(
      path([
        [338, 88],
        [404, 88],
      ]),
      path([
        [419, 88],
        [474, 88],
      ]),
      stroke(dim, 2),
    ),
  ].reverse();
}

export function makeVerificationAnimation() {
  const { match, compare, verdict } = verificationFrames;
  const layers = [
    layer(
      "Cited discrepancy",
      [
        group(
          path([
            [187, 225],
            [187, 253],
            [407, 253],
            [407, 214],
          ]),
          stroke(amber, 2),
          trim(compare + 22, compare + 58),
        ),
        group(dot(187, 225, 8), dot(407, 214, 8), fill(amber)),
      ],
      emerge(compare + 22, compare + 30),
    ),
    layer(
      "Verdict trace",
      [
        group(
          path([
            [297, 253],
            [297, 292],
            [516, 292],
          ]),
          stroke(amber, 1.4),
          trim(verdict, verdict + 20),
        ),
        group(dot(297, 253, 9), fill(amber)),
      ],
      emerge(verdict, verdict + 8),
    ),
    layer(
      "Tracked GEN-1 identifier",
      equipmentTag(),
      emerge(35, 50),
      position([
        [0, [147, 147]],
        [match, [147, 147]],
        [84, [226, 122]],
        [103, [314, 109]],
        [120, [379, 78]],
      ]),
    ),
    layer(
      "Nameplate capture brackets",
      [
        group(
          path([
            [138, 148],
            [138, 139],
            [154, 139],
          ]),
          path([
            [193, 139],
            [208, 139],
            [208, 148],
          ]),
          path([
            [138, 166],
            [138, 174],
            [154, 174],
          ]),
          path([
            [193, 174],
            [208, 174],
            [208, 166],
          ]),
          stroke(green, 1.8),
        ),
      ],
      scalar([
        [15, 0],
        [29, 100],
        [60, 100],
        [80, 0],
      ]),
    ),
    layer(
      "Capture sweep",
      [
        group(
          path([
            [99, 0],
            [252, 0],
          ]),
          stroke(green, 1.6),
        ),
      ],
      scalar([
        [16, 0],
        [24, 75],
        [38, 75],
        [49, 0],
      ]),
      position([
        [16, [0, 117]],
        [49, [0, 194]],
      ]),
    ),
    layer(
      "Equipment on the observed pad",
      generator(),
      scalar([
        [0, 84],
        [15, 100],
      ]),
      position([
        [0, [68, 91]],
        [17, [68, 83]],
      ]),
    ),
    layer(
      "Current drawing",
      drawing(),
      emerge(103, 123),
      position([
        [103, [0, 12]],
        [123, [0, 0]],
      ]),
    ),
    layer(
      "Required equipment footprint",
      [
        group(
          path(
            [
              [326, 224],
              [354, 203],
              [487, 203],
              [461, 224],
            ],
            true,
          ),
          stroke(mint, 1.5),
          fill(steel),
        ),
        group(
          path(
            [
              [348, 219],
              [366, 207],
              [465, 207],
              [449, 219],
            ],
            true,
          ),
          stroke(green),
          fill(green, 10),
        ),
      ],
      emerge(compare, compare + 18),
    ),
    layer("Observed equipment footprint", [
      group(
        path(
          [
            [44, 225],
            [67, 207],
            [286, 207],
            [262, 225],
          ],
          true,
        ),
        stroke(dim, 1.4),
        fill(steel),
      ),
      group(
        path([
          [44, 225],
          [262, 225],
          [286, 207],
        ]),
        stroke(amber, 1.8),
        trim(compare + 12, compare + 32),
      ),
    ]),
    layer(
      "Drafting grid drift",
      [
        group(
          ...Array.from({ length: 13 }, (_, i) =>
            path([
              [34 + i * 41, 44],
              [34 + i * 41, 301],
            ]),
          ),
          ...Array.from({ length: 8 }, (_, i) =>
            path([
              [26, 47 + i * 36],
              [532, 47 + i * 36],
            ]),
          ),
          stroke(dim, 1, 25),
        ),
      ],
      fixed(100),
      position([
        [0, [0, 0]],
        [compare + 18, [-9, 3]],
        [verdict, [-9, 3]],
      ]),
    ),
  ];

  return composition(layers);
}

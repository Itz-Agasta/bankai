type Point = [number, number];
type Keyframe<T> = [frame: number, value: T];

export const verificationFrames = { match: 66, compare: 148, verdict: 228, end: 300 } as const;

const ink = [0.055, 0.09, 0.075, 1];
const steel = [0.11, 0.18, 0.15, 1];
const dim = [0.25, 0.38, 0.32, 1];
const mint = [0.6, 0.86, 0.73, 1];
const green = [0.16, 1, 0.58, 1];
const amber = [1, 0.73, 0.36, 1];

const fixed = (k: number | number[]) => ({ a: 0, k });

function motion<T>(frames: Keyframe<T>[], values: (value: T) => number[]) {
  return {
    a: 1,
    k: frames.map(([t, value]) => ({
      t,
      s: values(value),
      o: { x: 0.4, y: 0 },
      i: { x: 0.2, y: 1 },
    })),
  };
}

const scalar = (frames: Keyframe<number>[]) => motion(frames, (value) => [value]);
const position = (frames: Keyframe<Point>[]) => motion(frames, ([x, y]) => [x, y, 0]);

function path(points: Point[], closed = false) {
  return {
    ty: "sh",
    ks: {
      a: 0,
      k: {
        v: points,
        i: points.map(() => [0, 0]),
        o: points.map(() => [0, 0]),
        c: closed,
      },
    },
  };
}

function rect(x: number, y: number, width: number, height: number, radius = 0) {
  return {
    ty: "rc",
    d: 1,
    p: fixed([x + width / 2, y + height / 2]),
    s: fixed([width, height]),
    r: fixed(radius),
  };
}

function dot(x: number, y: number, diameter: number) {
  return { ty: "el", d: 1, p: fixed([x, y]), s: fixed([diameter, diameter]) };
}

function stroke(color: number[], width = 1, opacity = 100) {
  return { ty: "st", c: fixed(color), w: fixed(width), o: fixed(opacity), lc: 2, lj: 2 };
}

function fill(color: number[], opacity = 100) {
  return { ty: "fl", c: fixed(color), o: fixed(opacity), r: 1 };
}

function group(...items: object[]) {
  return {
    ty: "gr",
    it: [
      ...items,
      {
        ty: "tr",
        p: fixed([0, 0]),
        a: fixed([0, 0]),
        s: fixed([100, 100]),
        r: fixed(0),
        o: fixed(100),
        sk: fixed(0),
        sa: fixed(0),
      },
    ],
  };
}

function trim(start: number, end: number) {
  return {
    ty: "tm",
    s: fixed(0),
    e: scalar([
      [start, 0],
      [end, 100],
    ]),
    o: fixed(0),
    m: 1,
  };
}

type LayerProperty = ReturnType<typeof fixed> | ReturnType<typeof scalar>;

function layer(
  name: string,
  shapes: object[],
  opacity: LayerProperty = fixed(100),
  offset: LayerProperty = fixed([0, 0, 0]),
) {
  return {
    nm: name,
    ty: 4,
    ip: 0,
    op: verificationFrames.end,
    st: 0,
    sr: 1,
    ks: {
      a: fixed([0, 0, 0]),
      s: fixed([100, 100, 100]),
      r: fixed(0),
      p: offset,
      o: opacity,
    },
    shapes,
  };
}

const emerge = (start: number, end = start + 15) =>
  scalar([
    [start, 0],
    [end, 100],
  ]);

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
  const { match, compare, verdict, end } = verificationFrames;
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

  return {
    v: "5.12.2",
    fr: 30,
    ip: 0,
    op: end,
    w: 560,
    h: 330,
    assets: [],
    layers: layers.map((item, index) => ({ ...item, ind: index + 1 })),
  };
}

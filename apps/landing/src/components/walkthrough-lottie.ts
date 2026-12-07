export type Point = [number, number];
type Keyframe<T> = [frame: number, value: T];

const animationEnd = 300;

export const ink = [0.055, 0.09, 0.075, 1];
export const steel = [0.11, 0.18, 0.15, 1];
export const dim = [0.25, 0.38, 0.32, 1];
export const mint = [0.6, 0.86, 0.73, 1];
export const green = [0.16, 1, 0.58, 1];
export const amber = [1, 0.73, 0.36, 1];

export const fixed = (k: number | number[]) => ({ a: 0, k });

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

export const scalar = (frames: Keyframe<number>[]) => motion(frames, (value) => [value]);
export const position = (frames: Keyframe<Point>[]) => motion(frames, ([x, y]) => [x, y, 0]);

export function path(points: Point[], closed = false) {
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

export function rect(x: number, y: number, width: number, height: number, radius = 0) {
  return {
    ty: "rc",
    d: 1,
    p: fixed([x + width / 2, y + height / 2]),
    s: fixed([width, height]),
    r: fixed(radius),
  };
}

export function dot(x: number, y: number, diameter: number) {
  return { ty: "el", d: 1, p: fixed([x, y]), s: fixed([diameter, diameter]) };
}

export function stroke(color: number[], width = 1, opacity = 100) {
  return { ty: "st", c: fixed(color), w: fixed(width), o: fixed(opacity), lc: 2, lj: 2 };
}

export function fill(color: number[], opacity = 100) {
  return { ty: "fl", c: fixed(color), o: fixed(opacity), r: 1 };
}

export function group(...items: object[]) {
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

export function trim(start: number, end: number) {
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

export function layer(
  name: string,
  shapes: object[],
  opacity: LayerProperty = fixed(100),
  offset: LayerProperty = fixed([0, 0, 0]),
) {
  return {
    nm: name,
    ty: 4,
    ip: 0,
    op: animationEnd,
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

export const emerge = (start: number, end = start + 15) =>
  scalar([
    [start, 0],
    [end, 100],
  ]);

export function composition(layers: ReturnType<typeof layer>[]) {
  return {
    v: "5.12.2",
    fr: 30,
    ip: 0,
    op: animationEnd,
    w: 560,
    h: 330,
    assets: [],
    layers: layers.map((item, index) => ({ ...item, ind: index + 1 })),
  };
}

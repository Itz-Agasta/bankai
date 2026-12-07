import { useEffect, useRef } from "react";
import type { AnimationItem } from "lottie-web";
import { useInView, useReducedMotion } from "@/lib/motion";

type Point = [number, number];

const bright = [0.69, 1, 0.77, 1];
const green = [0.31, 0.94, 0.56, 1];
const fixed = (k: number | number[]) => ({ a: 0, k });
const fade = (frames: [number, number][]) => ({
  a: 1,
  k: frames.map(([t, value]) => ({
    t,
    s: [value],
    i: { x: [0.72], y: [1] },
    o: { x: [0.28], y: [0] },
  })),
});

function line(points: Point[]) {
  return {
    ty: "sh",
    ks: {
      a: 0,
      k: {
        v: points,
        i: points.map(() => [0, 0]),
        o: points.map(() => [0, 0]),
        c: false,
      },
    },
  };
}

function stroke(color: number[], width: number, opacity = 100) {
  return { ty: "st", c: fixed(color), w: fixed(width), o: fixed(opacity), lc: 2, lj: 2 };
}

function makeScan() {
  const sweepPosition = {
    a: 1,
    k: [40, 204].map((y, index) => ({
      t: [14, 63][index],
      s: [0, y, 0],
      to: [0, 0, 0],
      ti: [0, 0, 0],
      i: { x: 0.6, y: 1 },
      o: { x: 0.4, y: 0 },
    })),
  };
  const layer = (
    ind: number,
    nm: string,
    shapes: object[],
    opacity: ReturnType<typeof fade>,
    position: object = fixed([0, 0, 0]),
  ) => ({
    ind,
    nm,
    ty: 4,
    ip: 0,
    op: 120,
    st: 0,
    sr: 1,
    ks: { a: fixed([0, 0, 0]), s: fixed([100, 100, 100]), r: fixed(0), p: position, o: opacity },
    shapes,
  });

  return {
    v: "5.12.2",
    fr: 60,
    ip: 0,
    op: 120,
    w: 400,
    h: 240,
    assets: [],
    layers: [
      layer(
        1,
        "Capture brackets",
        [
          line([
            [39, 66],
            [39, 36],
            [72, 36],
          ]),
          line([
            [328, 36],
            [361, 36],
            [361, 66],
          ]),
          line([
            [39, 174],
            [39, 204],
            [72, 204],
          ]),
          line([
            [328, 204],
            [361, 204],
            [361, 174],
          ]),
          stroke(bright, 3),
        ],
        fade([
          [0, 0],
          [13, 100],
          [62, 100],
          [71, 40],
          [79, 100],
          [97, 0],
        ]),
      ),
      layer(
        2,
        "Nameplate scan",
        [
          line([
            [40, 0],
            [360, 0],
          ]),
          stroke(bright, 2),
          stroke(green, 11, 35),
        ],
        fade([
          [12, 0],
          [21, 100],
          [60, 100],
          [70, 0],
        ]),
        sweepPosition,
      ),
    ],
  };
}

export function EvidenceScan({ ready }: { ready: boolean }) {
  const overlay = useRef<HTMLDivElement>(null);
  const played = useRef(false);
  const visible = useInView(overlay, "0px 0px -64px");
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const container = overlay.current;
    if (!ready || reducedMotion || !visible || !container || played.current) return;

    let disposed = false;
    let animation: AnimationItem | undefined;
    void import("lottie-web/build/player/lottie_light.js")
      .then(({ default: lottie }) => {
        if (disposed) return;
        animation = lottie.loadAnimation({
          container,
          renderer: "svg",
          loop: false,
          autoplay: true,
          animationData: makeScan(),
        });
        played.current = true;
      })
      .catch(() => {
        // The evidence photo is already visible if the animation can't load.
      });

    return () => {
      disposed = true;
      animation?.destroy();
    };
  }, [ready, reducedMotion, visible]);

  return <div ref={overlay} aria-hidden="true" className="pointer-events-none absolute inset-0" />;
}

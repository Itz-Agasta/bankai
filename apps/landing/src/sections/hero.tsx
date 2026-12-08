import { Fragment, useEffect, useRef, useState } from "react";
import { mountGlass } from "@/hero/glass";
import { captureUrl, videoUrl } from "@/content";
import { useReducedMotion } from "@/lib/motion";

const photo = "/bankai/hero-loop.jpg";
const loop = "/bankai/video/hero-loop.mp4";
const headline = "Kaya gets it to the pad. Bankai sees it land.".split(" ");
// ease-out on the delays themselves: early words wait longer between each other than late ones
const wordDelay = (i: number) => {
  const t = i / (headline.length - 1);
  return Math.round(80 + 520 * (1 - (1 - t) ** 2));
};

function useGlass(canvas: React.RefObject<HTMLCanvasElement | null>, reduced: boolean) {
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    const dispose = mountGlass(element, photo, reduced, loop);
    if (!dispose) setFailed(true);
    return () => dispose?.();
  }, [canvas, reduced]);
  return failed;
}

export function Hero() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();
  const failed = useGlass(canvas, reduced);

  return (
    <section id="top" className="relative isolate flex min-h-[min(100svh,880px)] overflow-hidden">
      {/* the plain photo only stands in when WebGL is off; otherwise black until the glass draws */}
      {failed && (
        <img
          src={photo}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-20 size-full object-cover opacity-40"
        />
      )}
      <canvas
        ref={canvas}
        aria-hidden="true"
        className="absolute inset-0 -z-10 size-full opacity-0 transition-opacity duration-1000 data-[ready=true]:opacity-100"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-black to-transparent"
      />
      <div className="page flex flex-1 flex-col justify-center pt-28 pb-24">
        <p className="hero-in text-sm text-white/70" style={{ animationDelay: "0ms" }}>
          The See step for Kaya's Amber
        </p>
        <h1 className="mt-5 max-w-[15ch] text-[clamp(42px,5.4vw,72px)] leading-[1.02] font-medium tracking-[-0.035em]">
          {headline.map((w, i) => (
            <Fragment key={i}>
              <span className="word" style={{ animationDelay: `${wordDelay(i)}ms` }}>
                {w}
              </span>{" "}
            </Fragment>
          ))}
        </h1>
        <p
          className="hero-in mt-6 max-w-[34rem] text-lg leading-relaxed text-white/72"
          style={{ animationDelay: "420ms" }}
        >
          Amber knows every order, submittal and drawing, but it can't see the job site. Bankai is
          the tool it calls when a unit arrives: a photo or voice note in, a cited verdict out.
        </p>
        <div className="hero-in mt-9 flex flex-wrap gap-2.5" style={{ animationDelay: "520ms" }}>
          <a className="btn bg-white text-black hover:bg-white/90" href={captureUrl}>
            Check a sample unit
          </a>
          <a className="btn btn-ghost backdrop-blur-sm" href={videoUrl}>
            Watch the 3-minute demo
          </a>
        </div>
      </div>
    </section>
  );
}

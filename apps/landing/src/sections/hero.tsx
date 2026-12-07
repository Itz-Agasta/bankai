import { useEffect, useRef } from "react";
import { captureUrl, videoUrl } from "@/content";
import { useReducedMotion } from "@/lib/motion";
import { HeroRing } from "./hero-ring";

function useField(canvas: React.RefObject<HTMLCanvasElement | null>, reduced: boolean) {
  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    let dispose: (() => void) | null = null;
    let cancelled = false;
    void import("@/hero/field").then(({ mountField }) => {
      if (!cancelled) dispose = mountField(element, reduced);
    });
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, [canvas, reduced]);
}

export function Hero() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();
  useField(canvas, reduced);

  return (
    <section id="top" className="relative isolate overflow-hidden">
      <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 -z-10 size-full" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,#000_30%,transparent_65%),linear-gradient(0deg,#000,transparent_30%)]"
      />
      <div className="page grid min-h-[min(100svh,820px)] items-center gap-6 pt-24 pb-10 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <h1
            className="hero-in max-w-[12ch] text-[clamp(44px,5.2vw,74px)] leading-[0.98] font-semibold tracking-[-0.045em]"
            style={{ animationDelay: "80ms" }}
          >
            Kaya gets it to the pad. Bankai sees it land.
          </h1>
          <p
            className="hero-in mt-6 max-w-[33rem] text-lg leading-relaxed text-muted-foreground"
            style={{ animationDelay: "200ms" }}
          >
            Amber knows every order, submittal and drawing, but it can't see the job site. Bankai is
            the tool it calls when a unit arrives: a photo or voice note in, a cited verdict out.
          </p>
          <div className="hero-in mt-8 flex flex-wrap gap-2.5" style={{ animationDelay: "320ms" }}>
            <a className="btn btn-primary" href={captureUrl}>
              Check a sample unit
            </a>
            <a className="btn btn-ghost" href={videoUrl}>
              Watch the 3-minute demo
            </a>
          </div>
        </div>
        <HeroRing reduced={reduced} />
      </div>
    </section>
  );
}

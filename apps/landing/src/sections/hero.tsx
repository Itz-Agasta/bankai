import { useEffect, useRef } from "react";
import { captureUrl, videoUrl } from "@/content";
import { useReducedMotion } from "@/lib/motion";

// review toggle while we pick a photo: ?bg=a shows the yard, default is the close-up
const photo =
  new URLSearchParams(location.search).get("bg") === "a"
    ? "/bankai/hero-site-a.jpg"
    : "/bankai/hero-site.jpg";

function useGlass(canvas: React.RefObject<HTMLCanvasElement | null>, reduced: boolean) {
  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    let dispose: (() => void) | null = null;
    let cancelled = false;
    void import("@/hero/glass").then(({ mountGlass }) => {
      if (!cancelled) dispose = mountGlass(element, photo, reduced);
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
  useGlass(canvas, reduced);

  return (
    <section id="top" className="relative isolate flex min-h-[min(100svh,880px)] overflow-hidden">
      {/* the plain photo shows until the glass shader is ready, and stays if WebGL is off */}
      <img
        src={photo}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-20 size-full object-cover opacity-40"
      />
      <canvas
        ref={canvas}
        aria-hidden="true"
        className="absolute inset-0 -z-10 size-full opacity-0 transition-opacity duration-1000 data-[ready=true]:opacity-100"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-black to-transparent"
      />
      <div className="page flex w-full flex-col justify-center pt-28 pb-24">
        <p className="hero-in text-sm text-white/70" style={{ animationDelay: "40ms" }}>
          The See step for Kaya's Amber
        </p>
        <h1
          className="hero-in mt-5 max-w-[15ch] text-[clamp(42px,5.4vw,72px)] leading-[1.02] font-medium tracking-[-0.035em]"
          style={{ animationDelay: "120ms" }}
        >
          Kaya gets it to the pad. Bankai sees it land.
        </h1>
        <p
          className="hero-in mt-6 max-w-[34rem] text-lg leading-relaxed text-white/72"
          style={{ animationDelay: "240ms" }}
        >
          Amber knows every order, submittal and drawing, but it can't see the job site. Bankai is
          the tool it calls when a unit arrives: a photo or voice note in, a cited verdict out.
        </p>
        <div className="hero-in mt-9 flex flex-wrap gap-2.5" style={{ animationDelay: "360ms" }}>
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

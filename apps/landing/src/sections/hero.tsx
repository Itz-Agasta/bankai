import { useEffect, useRef, useState } from "react";
import { captureUrl, tools, videoUrl } from "@/content";
import { useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

function useOrbit(canvas: React.RefObject<HTMLCanvasElement | null>, reduced: boolean) {
  const [front, setFront] = useState(tools.length - 1);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    let dispose: (() => void) | null = null;
    let cancelled = false;
    const fonts = Promise.all([
      document.fonts.load('600 76px "Inter Variable"'),
      document.fonts.load('500 30px "Geist Mono Variable"'),
    ]).catch(() => undefined);
    void Promise.all([import("@/hero/orbit"), fonts]).then(([{ mountOrbit }]) => {
      if (cancelled) return;
      dispose = mountOrbit(element, { reduced, onFront: setFront });
      if (!dispose) setFailed(true);
    });
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, [canvas, reduced]);

  return { front, failed };
}

export function Hero() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();
  const { front, failed } = useOrbit(canvas, reduced);
  const tool = tools[front];

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden pb-[460px] min-[900px]:min-h-[min(100svh,900px)] min-[900px]:pb-0"
    >
      <canvas
        ref={canvas}
        hidden={failed}
        className="absolute inset-0 -z-10 size-full cursor-grab touch-pan-y active:cursor-grabbing"
        aria-label="Kaya's tools orbiting Amber. Drag to spin. Bankai is the tool that sees the site."
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 -z-10 hidden w-[60%] bg-[linear-gradient(90deg,#000_35%,transparent)] min-[900px]:block"
      />
      <div className="page pointer-events-none pt-[clamp(140px,20vh,200px)]">
        <h1
          className="hero-in max-w-[11.5ch] text-[clamp(44px,5.8vw,80px)] leading-[0.98] font-semibold tracking-[-0.045em]"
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
        <div
          className="hero-in pointer-events-auto mt-8 flex flex-wrap gap-2.5"
          style={{ animationDelay: "320ms" }}
        >
          <a className="btn btn-primary" href={captureUrl}>
            Check a sample unit
          </a>
          <a className="btn btn-ghost" href={videoUrl}>
            Watch the 3-minute demo
          </a>
        </div>
      </div>

      {failed ? (
        <ul className="page mt-14 grid grid-cols-2 gap-2 min-[900px]:absolute min-[900px]:top-1/2 min-[900px]:right-0 min-[900px]:mt-0 min-[900px]:w-[440px] min-[900px]:-translate-y-1/2">
          {tools.map((t) => (
            <li
              key={t.name}
              className={cn("cell p-3 text-sm", t.see && "border-primary/50 text-primary")}
            >
              {t.name}
            </li>
          ))}
        </ul>
      ) : (
        <div
          aria-live="polite"
          className={cn(
            "pointer-events-none absolute right-[max(4vw,16px)] bottom-6 w-[min(360px,calc(100%-32px))] rounded-xl border bg-black/70 px-4 py-3.5 backdrop-blur-md max-[900px]:left-[max(4vw,16px)]",
            tool.see ? "border-primary/50" : "border-white/10",
          )}
        >
          <div className={cn("font-mono text-xs", tool.see ? "text-primary" : "text-faint")}>
            {tool.see ? "See, the missing step" : `Kaya, ${tool.role.toLowerCase()}`}
          </div>
          <div className="mt-1 font-medium">{tool.name}</div>
          <div className="text-sm text-muted-foreground">{tool.line}</div>
        </div>
      )}
      <p className="pointer-events-none absolute bottom-7 left-[max(4vw,16px)] hidden text-sm text-faint min-[900px]:block">
        Drag the ring to spin it
      </p>
    </section>
  );
}

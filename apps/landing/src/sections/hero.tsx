import { useEffect, useRef, useState } from "react";
import { bankaiCalls, captureUrl, tools, videoUrl } from "@/content";
import type { Phase } from "@/hero/orbit";
import { useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

function useOrbit(
  canvas: React.RefObject<HTMLCanvasElement | null>,
  card: React.RefObject<HTMLDivElement | null>,
  reduced: boolean,
) {
  const [call, setCall] = useState<{ index: number; phase: Phase }>({ index: 0, phase: "idle" });
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const element = canvas.current;
    const cardElement = card.current;
    if (!element || !cardElement) return;
    let dispose: (() => void) | null = null;
    let cancelled = false;
    const fonts = document.fonts.load('600 56px "Inter Variable"').catch(() => undefined);
    void Promise.all([import("@/hero/orbit"), fonts]).then(([{ mountOrbit }]) => {
      if (cancelled) return;
      dispose = mountOrbit(element, {
        reduced,
        card: cardElement,
        onCall: (index, phase) => setCall({ index, phase }),
      });
      if (!dispose) setFailed(true);
    });
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, [canvas, card, reduced]);

  return { call, failed };
}

function CallCard({ index, phase }: { index: number; phase: Phase }) {
  const c = bankaiCalls[Math.max(0, index)];
  const ok = c.status === "confirmed";
  return (
    <>
      <div className="flex items-center gap-2 text-faint">
        <span className="size-1.5 rounded-full bg-primary" />
        Amber, calling bankai
      </div>
      <div className="mt-1.5 text-white">
        {c.tool}
        <span className="text-faint">({c.args})</span>
      </div>
      {phase === "answer" ? (
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span
            className={cn(
              "rounded-md px-1.5 py-0.5",
              ok ? "bg-primary/15 text-primary" : "bg-flag/15 text-flag",
            )}
          >
            {c.status}
          </span>
          <span className="text-muted-foreground">{c.detail}</span>
        </div>
      ) : (
        <div className="mt-2 text-faint">reading records…</div>
      )}
    </>
  );
}

export function Hero() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { call, failed } = useOrbit(canvas, card, reduced);

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden pb-[460px] min-[900px]:min-h-[min(100svh,900px)] min-[900px]:pb-0"
    >
      <canvas
        ref={canvas}
        hidden={failed}
        className="absolute inset-0 -z-10 size-full cursor-grab touch-pan-y active:cursor-grabbing"
        aria-label="Amber, Kaya's agent, at the centre, calling Kaya's tools on its orbits. Bankai joins the empty seat and answers with cited verdicts."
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

      <div
        ref={card}
        aria-hidden="true"
        data-phase="idle"
        className="pointer-events-none absolute top-0 left-0 w-[290px] rounded-xl border border-primary/30 bg-black/80 px-3.5 py-3 font-mono text-xs leading-relaxed opacity-0 shadow-[0_20px_60px_-20px_rgb(62_207_142/0.4)] backdrop-blur-md transition-opacity duration-300 data-[phase=answer]:opacity-100 data-[phase=call]:opacity-100 max-[900px]:hidden"
      >
        <CallCard index={call.index} phase={call.phase} />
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
        <p className="pointer-events-none absolute right-[max(calc((100vw-1180px)/2+18px),calc(max(4vw,16px)+18px))] bottom-7 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-faint max-[900px]:left-[max(4vw,16px)]">
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-white/80" />
            Kaya's tools
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-primary" />
            Bankai
          </span>
          <span>Light along a link is a tool call from Amber</span>
        </p>
      )}
    </section>
  );
}

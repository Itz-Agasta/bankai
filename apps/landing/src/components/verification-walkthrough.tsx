import { useEffect, useRef, useState } from "react";
import type { AnimationItem } from "lottie-web";
import { Pause, Play, RotateCcw } from "lucide-react";
import { useInView, useReducedMotion } from "@/lib/motion";

const scenes = [
  {
    label: "Capture",
    title: "Read GEN-1 on site",
    description: "Bankai reads the generator’s nameplate. The field report places it on PAD-A.",
  },
  {
    label: "Match",
    title: "Find the project record",
    description: "Bankai matches GEN-1 to its equipment record and checks the current drawing.",
  },
  {
    label: "Compare",
    title: "Check the two locations",
    description: "The crew reported PAD-A. Drawing E-201 rev C calls for PAD-B.",
  },
  {
    label: "Verdict",
    title: "Installation blocked",
    description: "GEN-1 was observed on PAD-A. The current drawing calls for PAD-B.",
  },
] as const;

const finalScene = scenes.length - 1;

export function VerificationWalkthrough() {
  const figure = useRef<HTMLElement>(null);
  const container = useRef<HTMLDivElement>(null);
  const player = useRef<AnimationItem | null>(null);
  const lastScene = useRef(0);
  const visible = useInView(figure, "0px 0px -160px");
  const reducedMotion = useReducedMotion();
  const [requested, setRequested] = useState(false);
  const [ready, setReady] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const [paused, setPaused] = useState(false);
  const [finished, setFinished] = useState(false);
  const [scene, setScene] = useState(0);

  useEffect(() => {
    if (visible) setRequested(true);
  }, [visible]);

  useEffect(() => {
    const element = container.current;
    if (!requested || !element) return;
    let disposed = false;

    const showFallback = () => {
      if (!disposed) setUnavailable(true);
    };

    void Promise.all([
      import("lottie-web/build/player/lottie_light.js"),
      import("./verification-animation"),
    ])
      .then(([{ default: lottie }, { makeVerificationAnimation, verificationFrames }]) => {
        if (disposed) return;
        const animation = lottie.loadAnimation({
          container: element,
          renderer: "svg",
          loop: false,
          autoplay: false,
          animationData: makeVerificationAnimation(),
        });
        player.current = animation;
        animation.addEventListener("DOMLoaded", () => setReady(true));
        animation.addEventListener("data_failed", showFallback);
        animation.addEventListener("error", showFallback);
        animation.addEventListener("enterFrame", ({ currentTime }) => {
          const { match, compare, verdict } = verificationFrames;
          const next = [match, compare, verdict].filter((frame) => currentTime >= frame).length;
          if (next === lastScene.current) return;
          lastScene.current = next;
          setScene(next);
        });
        animation.addEventListener("complete", () => setFinished(true));
      })
      .catch(showFallback);

    return () => {
      disposed = true;
      player.current?.destroy();
      player.current = null;
    };
  }, [requested]);

  useEffect(() => {
    const animation = player.current;
    if (!ready || !animation) return;

    if (reducedMotion) {
      animation.goToAndStop(animation.getDuration(true) - 1, true);
      setFinished(true);
    } else if (!unavailable && visible && !paused && !finished) {
      animation.play();
    } else {
      animation.pause();
    }
  }, [ready, reducedMotion, visible, paused, finished, unavailable]);

  function controlPlayback() {
    if (finished) {
      player.current?.goToAndStop(0, true);
      setFinished(false);
      setPaused(false);
    } else {
      setPaused(!paused);
    }
  }

  const active = reducedMotion || unavailable ? finalScene : scene;
  const caption = scenes[active];
  const controlLabel = finished
    ? "Replay animation"
    : paused
      ? "Play animation"
      : "Pause animation";
  const ControlIcon = finished ? RotateCcw : paused ? Play : Pause;

  return (
    <figure
      ref={figure}
      className="overflow-hidden border border-[#26372f] bg-[#0c1511]"
      aria-label="Bankai generator verification walkthrough"
    >
      <p className="sr-only">
        Example verification. Bankai reads the GEN-1 nameplate, records PAD-A as the observed
        location, and matches the unit to the project record. Drawing E-201 revision C specifies
        PAD-B. Bankai flags the location mismatch and blocks installation.
      </p>
      <div className="flex min-h-12 flex-wrap items-center justify-between gap-x-4 border-b border-[#26372f] px-4 sm:px-6">
        <span className="font-mono text-xs text-[#a4c9b6]">
          Project Alpha / Generator verification
        </span>
        {!reducedMotion && !unavailable && (
          <button
            type="button"
            onClick={controlPlayback}
            disabled={!ready}
            className="inline-flex min-h-11 items-center gap-2 font-mono text-xs text-primary hover:text-foreground disabled:opacity-50"
          >
            <ControlIcon aria-hidden="true" className="size-4" />
            {controlLabel}
          </button>
        )}
      </div>
      <div className={unavailable ? undefined : "grid min-[760px]:grid-cols-[1.85fr_1fr]"}>
        <div
          className="relative aspect-[560/330] min-w-0 overflow-hidden bg-[radial-gradient(ellipse_at_40%_44%,#152920,#0a1510_75%)]"
          hidden={unavailable}
          aria-hidden="true"
        >
          <div ref={container} className="pointer-events-none absolute inset-0" />
          {ready && !unavailable && (
            <div className="pointer-events-none absolute inset-0 font-mono text-[clamp(0.625rem,1.25vw,0.8rem)]">
              <span className="absolute top-[82%] left-[27%] -translate-x-1/2 text-[#a4c9b6]">
                PAD-A / Observed
              </span>
              {active >= 1 && (
                <span className="absolute top-[13%] left-[72.5%] -translate-x-1/2 whitespace-nowrap text-[#a4c9b6]">
                  E-201 rev C
                </span>
              )}
              {active >= 2 && (
                <span className="absolute top-[82%] left-[72.5%] -translate-x-1/2 whitespace-nowrap text-[#a4c9b6]">
                  PAD-B / Required
                </span>
              )}
            </div>
          )}
        </div>
        <figcaption className="flex min-h-44 flex-col justify-center border-t border-[#26372f] px-5 py-6 sm:px-8 min-[760px]:border-t-0 min-[760px]:border-l">
          <ol className="mb-5 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs">
            {scenes.map(({ label }, index) => (
              <li
                key={label}
                aria-current={index === active ? "step" : undefined}
                className={index === active ? "text-primary" : "text-[#95a99f]"}
              >
                {label}
              </li>
            ))}
          </ol>
          <h3 className={active === finalScene ? "text-amber-300" : "text-foreground"}>
            {caption.title}
          </h3>
          <p className="mt-2 max-w-72 text-sm text-[#b3c4ba]">{caption.description}</p>
          {active === finalScene && (
            <p className="mt-4 font-mono text-xs text-amber-300">Source / E-201 rev C</p>
          )}
        </figcaption>
      </div>
    </figure>
  );
}

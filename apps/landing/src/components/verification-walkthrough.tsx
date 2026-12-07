import { useEffect, useRef, useState } from "react";
import type { AnimationItem } from "lottie-web";
import { Pause, Play, RotateCcw } from "lucide-react";
import { useInView, useReducedMotion } from "@/lib/motion";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { type WalkthroughStory, walkthroughStories } from "./walkthrough-stories";

export function VerificationWalkthrough() {
  return (
    <Tabs defaultValue={walkthroughStories[0].id} activationMode="manual">
      <TabsList
        variant="line"
        aria-label="Bankai walkthroughs"
        className="grid h-auto! w-full grid-cols-2 gap-1 sm:grid-cols-4"
      >
        {walkthroughStories.map((story) => (
          <TabsTrigger
            key={story.id}
            value={story.id}
            className="min-h-11 border-[#26372f] font-mono text-xs data-[state=active]:border-primary/50 data-[state=active]:text-primary after:hidden"
          >
            {story.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {walkthroughStories.map((story) => (
        <TabsContent key={story.id} value={story.id}>
          <StoryPlayer story={story} />
        </TabsContent>
      ))}
    </Tabs>
  );
}

function StoryPlayer({ story }: { story: WalkthroughStory }) {
  const { scenes } = story;
  const finalScene = scenes.length - 1;
  const figure = useRef<HTMLElement>(null);
  const container = useRef<HTMLDivElement>(null);
  const player = useRef<AnimationItem | null>(null);
  const lastScene = useRef(0);
  const visible = useInView(figure, "0px 0px -112px");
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

    void Promise.all([import("lottie-web/build/player/lottie_light.js"), story.load()])
      .then(([{ default: lottie }, { animationData, frames }]) => {
        if (disposed) return;
        const animation = lottie.loadAnimation({
          container: element,
          renderer: "svg",
          loop: false,
          autoplay: false,
          animationData,
        });
        player.current = animation;
        animation.addEventListener("DOMLoaded", () => setReady(true));
        animation.addEventListener("data_failed", showFallback);
        animation.addEventListener("error", showFallback);
        animation.addEventListener("enterFrame", ({ currentTime }) => {
          const nextFrame = frames.findIndex((frame) => currentTime < frame);
          const next = nextFrame === -1 ? frames.length : nextFrame;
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
  }, [requested, story]);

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
  const verdictColor = story.tone === "warning" ? "text-amber-300" : "text-primary";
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
      aria-label={story.label + " walkthrough"}
    >
      <p className="sr-only">{story.summary}</p>
      <div className="flex min-h-12 flex-wrap items-center justify-between gap-x-4 border-b border-[#26372f] px-4 sm:px-6">
        <span className="font-mono text-xs text-[#a4c9b6]">Project Alpha / {story.label}</span>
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
              {story.annotations.map(({ text, x, y, showFrom = 0, hideAt = scenes.length }) =>
                active >= showFrom && active < hideAt ? (
                  <span
                    key={text}
                    className="absolute -translate-x-1/2 whitespace-nowrap text-[#a4c9b6]"
                    style={{ left: x + "%", top: y + "%" }}
                  >
                    {text}
                  </span>
                ) : null,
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
          <h3 className={active === finalScene ? verdictColor : "text-foreground"}>
            {caption.title}
          </h3>
          <p className="mt-2 max-w-72 text-sm text-[#b3c4ba]">{caption.description}</p>
          {active === finalScene && (
            <p className={`mt-4 font-mono text-xs ${verdictColor}`}>Source / {story.source}</p>
          )}
        </figcaption>
      </div>
    </figure>
  );
}

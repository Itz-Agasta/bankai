import { useEffect, useRef, useState } from "react";
import { createHeroShader } from "@/lib/hero-shader";
import { useInView, useReducedMotion } from "@/lib/motion";

const pixelBudget = 800_000;
const frameInterval = 1000 / 30;

export function HeroBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const elapsed = useRef(0);
  const inView = useInView(canvasRef);
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reducedMotion) return;

    let shader: ReturnType<typeof createHeroShader> = null;
    let painted = false;
    let previousFrame: number | undefined;
    let frame = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const { clientWidth, clientHeight } = canvas;
      if (!clientWidth || !clientHeight) return;
      const scale = Math.min(1, Math.sqrt(pixelBudget / (clientWidth * clientHeight)));
      width = Math.max(1, Math.round(clientWidth * scale));
      height = Math.max(1, Math.round(clientHeight * scale));
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      previousFrame = undefined;
    };
    const tick = (now: number) => {
      const delta = previousFrame === undefined ? 0 : now - previousFrame;
      if (width && height && (previousFrame === undefined || delta >= frameInterval - 1)) {
        elapsed.current += delta / 1000;
        previousFrame = now;
        if (shader?.draw(elapsed.current, width, height) && !painted) {
          painted = true;
          setVisible(true);
        }
      }
      frame = requestAnimationFrame(tick);
    };
    const syncPlayback = () => {
      if (!inView || document.hidden || !shader) stop();
      else if (!frame) frame = requestAnimationFrame(tick);
    };
    const initialize = () => {
      if (!inView || shader) return;
      shader = createHeroShader(canvas);
      syncPlayback();
    };
    const onContextLost = (event: Event) => {
      event.preventDefault();
      stop();
      shader = null;
      painted = false;
      setVisible(false);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    canvas.addEventListener("webglcontextlost", onContextLost);
    canvas.addEventListener("webglcontextrestored", initialize);
    document.addEventListener("visibilitychange", syncPlayback);
    resize();
    initialize();

    return () => {
      stop();
      shader?.dispose();
      observer.disconnect();
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", initialize);
      document.removeEventListener("visibilitychange", syncPlayback);
      setVisible(false);
    };
  }, [inView, reducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="hero-background pointer-events-none absolute inset-x-0 top-0 -z-10 h-3/4"
    >
      <picture className="block size-full">
        <source media="(min-width: 1200px)" srcSet="/bankai/hero-background-desktop.png" />
        <source media="(min-width: 810px)" srcSet="/bankai/hero-background-tablet.png" />
        <img
          src="/bankai/hero-background-phone.png"
          alt=""
          className="size-full object-cover object-top"
        />
      </picture>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 block size-full"
        style={{ visibility: visible && !reducedMotion ? "visible" : "hidden" }}
      />
    </div>
  );
}

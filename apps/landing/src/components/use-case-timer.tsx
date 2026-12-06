import { useEffect, useState } from "react";

export function UseCaseTimer({
  slide,
  inView,
  reducedMotion,
  onAdvance,
}: {
  slide: string;
  inView: boolean;
  reducedMotion: boolean;
  onAdvance: () => void;
}) {
  const [paused, setPaused] = useState(false);
  const [pageVisible, setPageVisible] = useState(() => !document.hidden);

  useEffect(() => {
    const updateVisibility = () => setPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", updateVisibility);
    return () => document.removeEventListener("visibilitychange", updateVisibility);
  }, []);

  if (reducedMotion) {
    return (
      <div aria-hidden="true" className="grid h-6 items-center">
        <div className="h-0.5 bg-primary" />
      </div>
    );
  }

  const running = inView && pageVisible && !paused;
  const label = paused ? "Resume use case slideshow" : "Pause use case slideshow";

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className="grid h-6 w-full items-center"
      onClick={() => setPaused(!paused)}
    >
      <span aria-hidden="true" className="block h-0.5 overflow-hidden bg-primary/20">
        <span
          key={slide}
          className="use-case-progress block h-full origin-left bg-primary"
          data-running={running}
          onAnimationEnd={() => {
            if (running) onAdvance();
          }}
        />
      </span>
    </button>
  );
}

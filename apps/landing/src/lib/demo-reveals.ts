import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useState, type RefObject } from "react";

gsap.registerPlugin(ScrollTrigger);

const demoNames = ["terminal", "evidence", "flow"] as const;
type DemoName = (typeof demoNames)[number];

export function useDemoReveals(ref: RefObject<HTMLElement | null>) {
  const [revealed, setRevealed] = useState<Partial<Record<DemoName, true>>>({});

  useLayoutEffect(() => {
    const container = ref.current;
    if (!container) return;

    const completed = new Set<DemoName>();
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      let playing: gsap.core.Tween | undefined;
      let frame = 0;
      // Let every trigger update before choosing the next visible panel in page order.
      const schedule = () => {
        if (!frame) frame = requestAnimationFrame(revealNext);
      };
      const demos = demoNames.flatMap((name) => {
        const panel = container.querySelector<HTMLElement>(`[data-demo="${name}"]`);
        if (!panel || completed.has(name)) return [];

        const reveal = gsap.fromTo(
          panel,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.48,
            ease: "power3.out",
            paused: true,
            clearProps: "opacity,transform",
            onComplete: () => {
              completed.add(name);
              setRevealed((previous) => ({ ...previous, [name]: true }));
              if (playing === reveal) playing = undefined;
              schedule();
            },
          },
        );
        const trigger = ScrollTrigger.create({
          trigger: panel,
          start: "top 92%",
          end: "bottom top",
          onToggle: (self) => {
            if (!self.isActive && playing === reveal) reveal.progress(1);
            schedule();
          },
        });
        const revealOnFocus = () => reveal.progress(1);
        panel.addEventListener("focusin", revealOnFocus);
        return [{ name, panel, reveal, trigger, revealOnFocus }];
      });

      function revealNext() {
        frame = 0;
        if (playing) return;
        const next = demos.find(({ name, trigger }) => !completed.has(name) && trigger.isActive);
        if (!next) return;
        playing = next.reveal;
        playing.play();
      }

      schedule();
      return () => {
        cancelAnimationFrame(frame);
        for (const { panel, revealOnFocus } of demos) {
          panel.removeEventListener("focusin", revealOnFocus);
        }
      };
    });
    return () => media.revert();
  }, [ref]);

  return revealed;
}

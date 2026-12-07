import { Fragment, useEffect, useRef } from "react";
import { useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

// Scenario s018 from the eval set. Chips are record ids; the last sentence is the turn.
type Token = { text: string; chip?: boolean; turn?: boolean };
const story: Token[] = [
  ..."Drawing".split(" ").map((text) => ({ text })),
  { text: "E-201 rev C", chip: true },
  ..."moved".split(" ").map((text) => ({ text })),
  { text: "GEN-1", chip: true },
  ..."to Pad B. The PO line was right. Tracking said delivered. The crew signed for it. Every system said it was fine, and the crane set it on Pad A anyway."
    .split(" ")
    .map((text) => ({ text })),
  ..."Bankai is the step that looks.".split(" ").map((text) => ({ text, turn: true })),
];

export function Story() {
  const section = useRef<HTMLElement>(null);
  const words = useRef<(HTMLSpanElement | null)[]>([]);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = section.current;
    if (!el || reduced) return;
    let frame = 0;
    const paint = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const travel = rect.height - innerHeight;
      const progress = Math.min(1, Math.max(0, -rect.top / Math.max(1, travel)));
      const lit = (progress / 0.75) * (story.length + 2);
      // the last stretch of the scroll turns the page from black to white
      const fade = Math.min(1, Math.max(0, (progress - 0.8) / 0.18));
      const v = Math.round(255 * fade);
      const ink = Math.round(255 - 245 * fade);
      el.style.backgroundColor = `rgb(${v} ${v} ${v})`;
      el.style.color = `rgb(${ink} ${ink} ${ink})`;
      el.style.setProperty("--turn", fade > 0.5 ? "#0e7a4b" : "#3ecf8e");
      words.current.forEach((w, i) => {
        if (w) w.style.opacity = String(Math.min(1, Math.max(0.14, lit - i)));
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    paint();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, [reduced]);

  return (
    <section
      ref={section}
      aria-label="Why Bankai exists"
      className={cn("relative bg-black text-white", reduced ? "py-32" : "h-[300vh]")}
    >
      <div className={cn(!reduced && "sticky top-0 flex h-svh items-center")}>
        <p className="page text-[clamp(28px,3.6vw,50px)] leading-[1.22] font-medium tracking-[-0.03em]">
          {story.map((token, i) => (
            <Fragment key={i}>
              <span
                ref={(node) => {
                  words.current[i] = node;
                }}
                className={cn(
                  "transition-opacity duration-150",
                  token.chip &&
                    "mx-0.5 inline-block rounded-lg border border-current/20 bg-current/5 px-2 py-0.5 align-[0.08em] font-mono text-[0.62em] tracking-normal",
                  token.turn && "text-(--turn,#3ecf8e) transition-colors duration-500",
                )}
                style={{ opacity: reduced ? 1 : 0.14 }}
              >
                {token.text}
              </span>{" "}
            </Fragment>
          ))}
        </p>
      </div>
    </section>
  );
}

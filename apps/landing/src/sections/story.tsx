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

const glyphs = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

// a record id resolves from noise into its real text, left to right, like a plate being read
function decode(el: HTMLElement, text: string, alive: () => boolean) {
  const start = performance.now();
  const step = (now: number) => {
    if (!alive()) return;
    const p = Math.min(1, (now - start) / 520);
    const shown = Math.floor(p * text.length);
    el.textContent = [...text]
      .map((c, j) => (j < shown || c === " " || c === "-" ? c : glyphs[(Math.random() * 34) | 0]))
      .join("");
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

export function Story() {
  const section = useRef<HTMLElement>(null);
  const words = useRef<(HTMLSpanElement | null)[]>([]);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = section.current;
    if (!el || reduced) return;
    let frame = 0;
    let alive = true;
    const decoded = new Set<number>();
    const paint = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const travel = rect.height - innerHeight;
      const progress = Math.min(1, Math.max(0, -rect.top / Math.max(1, travel)));
      // all words are lit by the time the white intro starts to slide over (see Intro)
      const lit = (progress / 0.5) * (story.length + 2);
      words.current.forEach((w, i) => {
        if (!w) return;
        w.style.opacity = String(Math.min(1, Math.max(0.14, lit - i)));
        if (story[i].chip && lit - i > 0.4 && !decoded.has(i)) {
          decoded.add(i);
          decode(w.lastElementChild as HTMLElement, story[i].text, () => alive);
        }
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    paint();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      alive = false;
      decoded.forEach((i) => {
        const w = words.current[i];
        const shown = w?.lastElementChild;
        if (shown) shown.textContent = story[i].text;
      });
      cancelAnimationFrame(frame);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, [reduced]);

  return (
    <section
      ref={section}
      aria-label="Why Bankai exists"
      className={cn("relative bg-black text-white", reduced ? "py-32" : "h-[320vh]")}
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
                  token.turn && "text-primary",
                )}
                style={{ opacity: reduced ? 1 : 0.14 }}
              >
                {token.chip ? (
                  // screen readers get the id; the decode plays on a hidden copy
                  <>
                    <span className="sr-only">{token.text}</span>
                    <span aria-hidden="true">{token.text}</span>
                  </>
                ) : (
                  token.text
                )}
              </span>{" "}
            </Fragment>
          ))}
        </p>
      </div>
    </section>
  );
}

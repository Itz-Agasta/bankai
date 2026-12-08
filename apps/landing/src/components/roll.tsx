import { useInView } from "motion/react";
import { useRef } from "react";
import { useReducedMotion } from "@/lib/motion";

const digits = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

// Digits roll into place like an odometer the first time they scroll into view.
// A zero counts down from 9, everything else counts up from 0.
export function Roll({ value, delay = 0 }: { value: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  // without IntersectionObserver the real values show straight away
  const seen =
    useInView(ref, { once: true, margin: "0px 0px -12% 0px" }) ||
    !("IntersectionObserver" in window);
  const reduced = useReducedMotion();
  let n = 0;

  return (
    <span ref={ref} className="inline-flex">
      <span className="sr-only">{value}</span>
      {[...value].map((ch, i) => {
        const d = Number(ch);
        if (ch === " " || Number.isNaN(d)) {
          return (
            <span key={i} aria-hidden="true">
              {ch}
            </span>
          );
        }
        const from = d === 0 ? 9 : 0;
        const at = seen || reduced ? d : from;
        const wait = delay + 0.07 * n++;
        return (
          <span key={i} aria-hidden="true" className="inline-block h-[1em] overflow-hidden">
            <span
              className="flex flex-col"
              style={{
                transform: `translateY(${-at}em)`,
                transition: reduced
                  ? undefined
                  : `transform 1.4s cubic-bezier(0.23, 1, 0.32, 1) ${wait}s`,
              }}
            >
              {digits.map((x) => (
                <span key={x} className="h-[1em]">
                  {x}
                </span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
}

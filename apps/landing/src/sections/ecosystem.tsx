import { Rise } from "@/components/reveal";
import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

// Kaya's products (usekaya.ai/products) plus Foreman, and where Bankai sits among them.
const nodes = [
  {
    name: "Supply Chain",
    step: "Track",
    line: "Follows long-lead equipment from factory to shipping.",
  },
  { name: "OFCI", step: "Track", line: "Tracks owner-furnished equipment end to end." },
  { name: "Last Mile", step: "Deliver", line: "From supplier confirmation to site arrival." },
  { name: "Atlas", step: "Deliver", line: "Brought to the pad in the order crews will set it." },
  {
    name: "Bankai",
    step: "See",
    line: "Checks what landed: right unit, right pad, every part, latest revision. Every claim cited.",
    see: true,
  },
  {
    name: "Foreman",
    step: "Predict",
    line: "Delay-cascade risk coming into Amber. Bankai's install_readiness is a fact it can read.",
  },
];
const BANKAI = 4;
const R = 38;
const STEP = (Math.PI * 2) / nodes.length;
const angleOf = (i: number) => i * STEP - Math.PI / 2;
const point = (a: number) => [50 + Math.cos(a) * R, 50 + Math.sin(a) * R] as const;

const chain = [
  ["Track", "Supply Chain and OFCI follow every long-lead unit."],
  ["Deliver", "Last Mile and Atlas bring it to the pad."],
  ["See", "Bankai checks what actually landed against the records."],
  ["Predict", "Foreman turns that fact into schedule risk."],
] as const;

// the bright tail that runs around the ring, like Planhat's
function arcPath(head: number, length = 0.9) {
  const [x0, y0] = point(head - length);
  const [x1, y1] = point(head);
  return `M ${x0.toFixed(2)} ${y0.toFixed(2)} A ${R} ${R} 0 0 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`;
}

export function Ecosystem() {
  const reduced = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const arc = useRef<SVGPathElement>(null);
  const visible = useInView(section, "-15% 0px");
  const [active, setActive] = useState(BANKAI);
  const head = useRef(angleOf(0) - 0.2);
  const pausedUntil = useRef(0);

  useEffect(() => {
    if (reduced || !visible) return;
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(64, now - last) / 1000;
      last = now;
      if (now > pausedUntil.current) head.current += dt * 0.42;
      arc.current?.setAttribute("d", arcPath(head.current));
      // the node the arc reached most recently is the active one
      const t = (((head.current + Math.PI / 2) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      const i = Math.floor(t / STEP + 0.02) % nodes.length;
      setActive((a) => (a === i ? a : i));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reduced, visible]);

  const pick = (i: number) => {
    head.current = angleOf(i) + 0.001;
    pausedUntil.current = performance.now() + 6000;
    arc.current?.setAttribute("d", arcPath(head.current));
    setActive(i);
  };
  const node = nodes[active];

  return (
    <section ref={section} id="ecosystem" className="scroll-mt-20 bg-black text-white">
      <div className="page grid gap-14 py-32 lg:grid-cols-[1fr_1fr] lg:items-center">
        <div className="flex flex-col">
          <Rise>
            <h2 className="max-w-[16ch] text-[clamp(32px,3.6vw,48px)] leading-[1.06] font-medium tracking-[-0.035em]">
              One agent, every tool it needs. One of them looks.
            </h2>
          </Rise>
          <ol className="mt-10 space-y-3.5">
            {chain.map(([step, text]) => {
              const on = node.step === step;
              return (
                <li key={step} className="flex gap-4 text-[15px]">
                  <span
                    className={cn(
                      "w-16 shrink-0 font-mono text-xs leading-6 transition-colors duration-300",
                      step === "See" ? "text-primary" : on ? "text-white" : "text-white/40",
                    )}
                  >
                    {step}
                  </span>
                  <span
                    className={cn(
                      "transition-colors duration-300 ease-[cubic-bezier(0.44,0,0.56,1)]",
                      on ? "text-white" : "text-white/50",
                    )}
                  >
                    {text}
                  </span>
                </li>
              );
            })}
          </ol>
          <div className="mt-14 min-h-[112px] border-t border-white/15 pt-6" aria-live="polite">
            <div
              key={node.name}
              style={{ animation: "rise 400ms cubic-bezier(0.44,0,0.56,1) both" }}
            >
              <div className="flex items-baseline gap-3">
                <h3 className={cn("text-[17px] font-medium", node.see && "text-primary")}>
                  {node.name}
                </h3>
                <span className="font-mono text-xs text-white/45">{node.step}</span>
              </div>
              <p className="mt-2 max-w-[44ch] text-[15px] leading-relaxed text-white/60">
                {node.line}
              </p>
            </div>
          </div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[520px]">
          <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 size-full">
            <circle
              cx="50"
              cy="50"
              r={R}
              fill="none"
              stroke="rgb(255 255 255 / 0.2)"
              strokeWidth="0.22"
            />
            {nodes.map((n, i) => {
              const [x, y] = point(angleOf(i));
              const on = i === active;
              return (
                <line
                  key={n.name}
                  x1="50"
                  y1="50"
                  x2={x}
                  y2={y}
                  className="transition-[stroke,opacity] duration-500"
                  stroke={n.see ? "var(--color-primary)" : "#fff"}
                  strokeOpacity={n.see ? (on ? 1 : 0.55) : on ? 0.35 : 0.07}
                  strokeWidth={n.see ? 0.35 : 0.2}
                  strokeDasharray={n.see ? undefined : "0.8 0.8"}
                />
              );
            })}
            {!reduced && (
              <path
                ref={arc}
                d={arcPath(head.current)}
                fill="none"
                stroke={active === BANKAI ? "var(--color-primary)" : "#fff"}
                strokeWidth="0.45"
                strokeLinecap="round"
                className="transition-[stroke] duration-500"
              />
            )}
          </svg>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
            <div className="text-[clamp(22px,2.4vw,30px)] font-medium tracking-[-0.02em] text-white/85">
              Amber
            </div>
            <div className="mt-1 text-xs text-white/45">Kaya's agent</div>
          </div>
          {nodes.map((n, i) => {
            const [x, y] = point(angleOf(i));
            const on = i === active;
            const right = x >= 50;
            return (
              <button
                key={n.name}
                type="button"
                onClick={() => pick(i)}
                aria-pressed={on}
                aria-label={`${n.name}, ${n.step}`}
                className="group absolute flex -translate-x-1/2 -translate-y-1/2 items-center p-2"
                style={{ left: `${x}%`, top: `${y}%` }}
              >
                <span
                  className={cn(
                    "block rounded-full border transition-all duration-300 ease-[cubic-bezier(0.44,0,0.56,1)]",
                    n.see ? "border-primary" : "border-white",
                    on ? "size-4" : "size-3",
                    on ? (n.see ? "bg-primary" : "bg-white") : "bg-black",
                  )}
                />
                <span
                  className={cn(
                    "absolute font-mono text-[11px] whitespace-nowrap uppercase transition-colors duration-300",
                    right ? "left-8" : "right-8",
                    n.see
                      ? "text-primary"
                      : on
                        ? "text-white"
                        : "text-white/50 group-hover:text-white",
                  )}
                >
                  {n.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { useEffect, useState } from "react";
import { useReducedMotion } from "@/lib/motion";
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

const chain = [
  ["Track", "Supply Chain and OFCI follow every long-lead unit."],
  ["Deliver", "Last Mile and Atlas bring it to the pad."],
  ["See", "Bankai checks what actually landed against the records."],
  ["Predict", "Foreman turns that fact into schedule risk."],
] as const;

export function Ecosystem() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(BANKAI);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (reduced || touched) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % nodes.length), 3200);
    return () => window.clearInterval(id);
  }, [reduced, touched]);

  const pick = (i: number) => {
    setTouched(true);
    setActive(i);
  };
  const node = nodes[active];

  return (
    <section id="ecosystem" className="scroll-mt-20 bg-black text-white">
      <div className="page grid gap-14 py-32 lg:grid-cols-[1fr_1fr] lg:items-center">
        <div className="flex flex-col">
          <h2 className="max-w-[16ch] text-[clamp(32px,3.6vw,48px)] leading-[1.06] font-medium tracking-[-0.035em]">
            One agent, every tool it needs. One of them looks.
          </h2>
          <ol className="mt-10 space-y-3.5">
            {chain.map(([step, text]) => (
              <li key={step} className="flex gap-4 text-[15px]">
                <span
                  className={cn(
                    "w-16 shrink-0 font-mono text-xs leading-6",
                    step === "See" ? "text-primary" : "text-white/45",
                  )}
                >
                  {step}
                </span>
                <span className={step === "See" ? "text-white" : "text-white/70"}>{text}</span>
              </li>
            ))}
          </ol>
          <div className="mt-14 min-h-[112px] border-t border-white/15 pt-6" aria-live="polite">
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

        <div className="relative mx-auto aspect-square w-full max-w-[520px]">
          <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 size-full">
            <circle
              cx="50"
              cy="50"
              r="38"
              fill="none"
              stroke="rgb(255 255 255 / 0.22)"
              strokeWidth="0.25"
            />
            {nodes.map((n, i) => {
              const a = (i / nodes.length) * Math.PI * 2 - Math.PI / 2;
              return (
                <line
                  key={n.name}
                  x1="50"
                  y1="50"
                  x2={50 + Math.cos(a) * 38}
                  y2={50 + Math.sin(a) * 38}
                  stroke={n.see ? "var(--color-primary)" : "rgb(255 255 255 / 0.08)"}
                  strokeWidth={n.see ? 0.35 : 0.2}
                  strokeDasharray={n.see ? undefined : "0.8 0.8"}
                />
              );
            })}
          </svg>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
            <div className="text-[clamp(22px,2.4vw,30px)] font-medium tracking-[-0.02em] text-white/85">
              Amber
            </div>
            <div className="mt-1 text-xs text-white/45">Kaya's agent</div>
          </div>
          {nodes.map((n, i) => {
            const a = (i / nodes.length) * Math.PI * 2 - Math.PI / 2;
            const x = 50 + Math.cos(a) * 38;
            const y = 50 + Math.sin(a) * 38;
            const on = i === active;
            const right = x >= 50;
            return (
              <button
                key={n.name}
                type="button"
                onClick={() => pick(i)}
                aria-pressed={on}
                className="group absolute flex -translate-x-1/2 -translate-y-1/2 items-center p-2"
                style={{ left: `${x}%`, top: `${y}%` }}
              >
                <span
                  className={cn(
                    "block rounded-full border transition-all duration-300",
                    n.see ? "border-primary" : "border-white",
                    on ? "size-4" : "size-3",
                    on ? (n.see ? "bg-primary" : "bg-white") : "bg-black",
                  )}
                />
                <span
                  className={cn(
                    "absolute font-mono text-[11px] whitespace-nowrap uppercase transition-colors",
                    right ? "left-8" : "right-8",
                    n.see
                      ? "text-primary"
                      : on
                        ? "text-white"
                        : "text-white/55 group-hover:text-white",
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

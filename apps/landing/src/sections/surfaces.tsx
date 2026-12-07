import { Rise } from "@/components/reveal";
import { useEffect, useRef, useState } from "react";
import { VerificationWalkthrough } from "@/components/verification-walkthrough";
import { useInView, useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { McpTerminal } from "./mcp-terminal";

type Surface = { id: string; title: string; body: string; seconds: number };
const surfaces: Surface[] = [
  {
    id: "mcp",
    title: "Inside Amber, over MCP",
    body: "Any MCP client calls verify_equipment and gets structured JSON back: status, install readiness, each failing check with its citations. A real run, condensed to fit.",
    seconds: 14,
  },
  {
    id: "app",
    title: "On a site walk, in the phone app",
    body: "Point the phone at a unit or hold to talk. The same verdict, readable at a glance, with the sources one tap away.",
    seconds: 12,
  },
  {
    id: "walk",
    title: "What it catches",
    body: "Wrong pad, short shipment, a claim in a voice note, an unreadable plate. Four checks from Project Alpha, step by step.",
    seconds: 16,
  },
];

function Media({ id, reduced }: { id: string; reduced: boolean }) {
  if (id === "walk") return <VerificationWalkthrough />;
  if (id === "mcp") return <McpTerminal />;
  return (
    <video
      className="mx-auto w-[250px] rounded-[26px] border border-white/10 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.8)]"
      src="/bankai/video/f3-gen3.mp4"
      poster="/bankai/video/f3-gen3.jpg"
      autoPlay={!reduced}
      controls={reduced}
      muted
      loop
      playsInline
      aria-label="Screen recording of the Bankai app flagging GEN-3 as a rejected substitute"
    />
  );
}

export function Surfaces() {
  const reduced = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const visible = useInView(section, "-20% 0px");
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const auto = visible && !held && !reduced;

  // advance like Planhat's list: a thin line fills under the open item, then the next opens
  useEffect(() => {
    if (!auto) return;
    const id = window.setTimeout(
      () => setActive((a) => (a + 1) % surfaces.length),
      surfaces[active].seconds * 1000,
    );
    return () => window.clearTimeout(id);
  }, [auto, active]);

  return (
    <section ref={section} id="surfaces" className="scroll-mt-20 bg-black text-white">
      <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
        <div className="flex flex-col py-24 pr-[calc(max(4vw,16px)+18px)] pl-[max(calc((100vw-1180px)/2+18px),calc(max(4vw,16px)+18px))] lg:pr-12">
          <Rise>
            <h2 className="max-w-[14ch] text-[clamp(32px,3.6vw,48px)] leading-[1.06] font-medium tracking-[-0.035em]">
              One core. Every way in.
            </h2>
          </Rise>
          <ul className="mt-auto pt-16">
            {surfaces.map((s, i) => (
              <li key={s.id} className="relative border-b border-white/15">
                <button
                  type="button"
                  onClick={() => {
                    setHeld(true);
                    setActive(i);
                  }}
                  aria-expanded={i === active}
                  className={cn(
                    "w-full py-4 text-left text-[17px] transition-colors duration-300 ease-[cubic-bezier(0.44,0,0.56,1)]",
                    i === active ? "text-white" : "text-white/50 hover:text-white/80",
                  )}
                >
                  {s.title}
                </button>
                {i === active && (
                  <p className="-mt-1 pb-5 text-[15px] leading-relaxed text-white/60">{s.body}</p>
                )}
                {i === active && auto && (
                  <span
                    key={`${s.id}-${active}`}
                    aria-hidden="true"
                    className="absolute -bottom-px left-0 h-px w-full origin-left bg-white"
                    style={{ animation: `fill ${s.seconds}s linear both` }}
                  />
                )}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative min-h-[560px] overflow-hidden">
          <img
            src="/bankai/hero-site.jpg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 size-full object-cover"
          />
          <div className="relative flex h-full items-center p-6 sm:p-12">
            <div
              key={active}
              className="w-full bg-[#0b0b0b] p-4 sm:p-6"
              style={{ animation: "rise 500ms cubic-bezier(0.44,0,0.56,1) both" }}
            >
              <Media id={surfaces[active].id} reduced={reduced} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

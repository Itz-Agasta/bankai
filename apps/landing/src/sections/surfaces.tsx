import { useState } from "react";
import { VerificationWalkthrough } from "@/components/verification-walkthrough";
import { useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

type Surface = { id: string; title: string; body: string };
const surfaces: Surface[] = [
  {
    id: "mcp",
    title: "Inside Amber, over MCP",
    body: "Any MCP client calls verify_equipment and gets structured JSON back: status, install readiness, each failing check with its citations.",
  },
  {
    id: "app",
    title: "On a site walk, in the phone app",
    body: "Point the phone at a unit or hold to talk. The same verdict, readable at a glance, with the sources one tap away.",
  },
  {
    id: "walk",
    title: "What it catches",
    body: "Wrong pad, short shipment, a claim in a voice note, an unreadable plate. Four checks from Project Alpha, step by step.",
  },
];

function Media({ id, reduced }: { id: string; reduced: boolean }) {
  if (id === "walk") return <VerificationWalkthrough />;
  const phone = id === "app";
  return (
    <video
      key={id}
      className={cn(
        "mx-auto border border-white/10 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.8)]",
        phone ? "w-[250px] rounded-[26px]" : "w-full rounded-lg",
      )}
      src={phone ? "/bankai/video/f3-gen3.mp4" : "/bankai/video/mcp.mp4"}
      poster={phone ? "/bankai/video/f3-gen3.jpg" : "/bankai/video/mcp.jpg"}
      autoPlay={!reduced}
      controls={reduced}
      muted
      loop
      playsInline
      aria-label={
        phone
          ? "Screen recording of the Bankai app flagging GEN-3 as a rejected substitute"
          : "Screen recording of Claude Code calling Bankai's verify_equipment tool for GEN-1"
      }
    />
  );
}

export function Surfaces() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);

  return (
    <section id="surfaces" className="scroll-mt-20 bg-black text-white">
      <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
        <div className="flex flex-col py-24 pr-[calc(max(4vw,16px)+18px)] pl-[max(calc((100vw-1180px)/2+18px),calc(max(4vw,16px)+18px))] lg:pr-12">
          <h2 className="max-w-[14ch] text-[clamp(32px,3.6vw,48px)] leading-[1.06] font-medium tracking-[-0.035em]">
            One core. Every way in.
          </h2>
          <ul className="mt-auto pt-16">
            {surfaces.map((s, i) => (
              <li key={s.id} className="border-b border-white/15">
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-expanded={i === active}
                  className={cn(
                    "w-full py-4 text-left text-[17px] transition-colors",
                    i === active ? "text-white" : "text-white/50 hover:text-white/80",
                  )}
                >
                  {s.title}
                </button>
                {i === active && (
                  <p className="-mt-1 pb-5 text-[15px] leading-relaxed text-white/60">{s.body}</p>
                )}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative min-h-[520px] overflow-hidden">
          <img
            src="/bankai/hero-site.jpg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 size-full object-cover"
          />
          <div className="relative flex h-full items-center p-6 sm:p-12">
            <div className="w-full bg-[#0b0b0b] p-4 sm:p-6">
              <Media id={surfaces[active].id} reduced={reduced} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

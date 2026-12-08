import { Rise } from "@/components/reveal";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { McpTerminal } from "./mcp-terminal";

const ease = [0.23, 1, 0.32, 1] as const;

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
];

function Media({ id, reduced }: { id: string; reduced: boolean }) {
  if (id === "mcp") return <McpTerminal />;
  return (
    <video
      className="mx-auto h-[min(540px,100%)] w-auto rounded-[30px] border border-white/15 shadow-[0_40px_100px_-20px_rgb(0_0_0/0.9)]"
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
                <AnimatePresence initial={false}>
                  {i === active && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: reduced ? 0 : 0.28, ease }}
                      className="-mt-1 overflow-hidden"
                    >
                      <p className="min-h-[96px] pb-5 text-[15px] leading-relaxed text-white/60">
                        {s.body}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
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
        <div className="relative h-[680px] overflow-hidden sm:h-[560px] lg:h-auto lg:min-h-[640px]">
          <img
            src="/bankai/hero-site.jpg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 size-full scale-110 object-cover blur-[10px] brightness-[0.55] saturate-[0.9]"
          />
          {/* fixed stage: switching items never changes the section height */}
          <AnimatePresence initial={false}>
            <motion.div
              key={active}
              className="absolute inset-0 flex items-center justify-center p-6 sm:p-12"
              initial={{
                opacity: 0,
                y: reduced ? 0 : 16,
                filter: reduced ? "blur(0px)" : "blur(4px)",
              }}
              animate={{
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
                transition: { duration: 0.45, ease },
              }}
              exit={{
                opacity: 0,
                filter: reduced ? "blur(0px)" : "blur(4px)",
                transition: { duration: 0.2, ease },
              }}
            >
              <Media id={surfaces[active].id} reduced={reduced} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

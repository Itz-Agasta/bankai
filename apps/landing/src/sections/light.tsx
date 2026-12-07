import type { ReactNode } from "react";
import { Rise, ScaleIn, Words } from "@/components/reveal";
import { useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

const steps = [
  "Reads the GEN-1 nameplate from the photo",
  "Matches PO-1001 line 1 and approved submittal SUB-01",
  "Finds drawing E-201 rev C puts GEN-1 on Pad B",
  "Flags it and blocks the install, with every source cited",
];

// The white half of the page slides up over the last screen of the pinned story, like a curtain.
export function Curtain({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <div
      className={cn(
        "relative z-10 bg-white",
        !reduced && "-mt-[100svh] shadow-[0_-30px_80px_-20px_rgb(0_0_0/0.6)]",
      )}
    >
      {children}
    </div>
  );
}

export function Intro() {
  return (
    <section className="bg-white text-[#0a0a0a]">
      <div className="page grid items-end gap-10 pt-36 pb-16 lg:grid-cols-[1.2fr_1fr]">
        <Rise>
          <h2 className="max-w-[14ch] text-[clamp(38px,5vw,68px)] leading-[1.02] font-medium tracking-[-0.04em]">
            Amber's eyes and ears on the job site.
          </h2>
        </Rise>
        <Words
          className="max-w-[30rem] text-lg leading-relaxed text-black/70"
          text="A site engineer photographs a unit or talks through a walk. Bankai links it to the purchase order, the approved submittal, the drawing revision in force and the schedule, then answers with a verdict and a source for every claim."
        />
      </div>
    </section>
  );
}

export function ProductFrame() {
  const reduced = useReducedMotion();
  return (
    <section id="product" className="scroll-mt-20 bg-white pb-28 text-[#0a0a0a]">
      <figure className="page">
        <ScaleIn>
          <div className="relative overflow-hidden">
            <img
              src="/bankai/hero-site.jpg"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 size-full object-cover"
            />
            <div className="relative m-4 grid items-center gap-10 bg-[#0b0b0b] p-6 text-white sm:m-8 sm:p-10 md:m-12 md:grid-cols-[auto_1fr] lg:gap-16 lg:p-14">
              <video
                className="mx-auto w-full max-w-[260px] rounded-[28px] border border-white/10 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.8)] sm:max-w-[300px]"
                src="/bankai/video/f1-gen1.mp4"
                poster="/bankai/video/f1-gen1.jpg"
                autoPlay={!reduced}
                controls={reduced}
                muted
                loop
                playsInline
                aria-label="Screen recording of the Bankai app checking generator GEN-1 on Project Alpha"
              />
              <div>
                <p className="text-sm text-white/55">Sample GEN-1, Project Alpha</p>
                <h3 className="mt-3 max-w-[18ch] text-[clamp(26px,2.6vw,36px)] leading-[1.1] font-medium tracking-[-0.03em]">
                  The right generator, on the wrong pad.
                </h3>
                <ol className="mt-8 border-t border-white/10">
                  {steps.map((step, i) => (
                    <li
                      key={step}
                      className="flex gap-4 border-b border-white/10 py-3.5 text-[15px] text-white/80"
                    >
                      <span className="font-mono text-xs leading-6 text-white/40">{i + 1}</span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </ScaleIn>
        <figcaption className="mt-3 text-sm text-black/50">
          The live app, recorded on our hosted demo. Nothing on this page is mocked up.
        </figcaption>
      </figure>
    </section>
  );
}

const facts = [
  {
    title: "Five MCP tools",
    body: "Amber calls Bankai like any other tool. Only apply_update writes, and only after a person approves.",
  },
  {
    title: "A source on every claim",
    body: "A value without a citation is dropped before it reaches anyone.",
  },
  {
    title: "Knows when to stop",
    body: "Glare, a blurred plate or a missing record goes to a person instead of a guess.",
  },
];

export function Statement() {
  return (
    <section className="bg-white pb-28 text-[#0a0a0a]">
      <div className="page">
        <blockquote>
          <div className="text-[clamp(44px,7.4vw,112px)] leading-[0.98] font-medium tracking-[-0.045em]">
            <Rise>
              <span className="block">“Amber can't see</span>
            </Rise>
            <Rise delay={0.12}>
              <span className="block pl-[18%]">the job site.”</span>
            </Rise>
          </div>
          <footer className="mt-6 pl-[18%] text-[15px] text-black/60">
            Kaya AI Grand Challenge, Track 02 brief
          </footer>
        </blockquote>
        <div className="mt-20 grid gap-10 border-t border-black/15 pt-10 md:grid-cols-3">
          {facts.map((f, i) => (
            <Rise key={f.title} delay={i * 0.1}>
              <h3 className="text-[17px] font-medium">{f.title}</h3>
              <p className="mt-2 max-w-[30ch] text-[15px] leading-relaxed text-black/60">
                {f.body}
              </p>
            </Rise>
          ))}
        </div>
      </div>
    </section>
  );
}

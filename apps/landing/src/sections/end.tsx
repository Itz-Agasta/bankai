import { CopyButton } from "@/components/copy";
import { Rise } from "@/components/reveal";
import { Roll } from "@/components/roll";
import { ChevronRight } from "lucide-react";
import { appUrl, evalUrl, mcpCommand, repository } from "@/content";

const numbers = [
  {
    value: "0",
    unit: "/26",
    roll: true,
    label: "Wrong answers among the held-out cases it answered",
  },
  { value: "8", roll: true, label: "Held-out cases sent to a person instead of guessed" },
  { value: "0", roll: true, label: "Invented values, across every split" },
  { value: "~1¢", label: "Per two-photo check, 8.5 s, measured live" },
];
// uneven gaps so the row lands as a wave, not a metronome
const stagger = [0, 0.08, 0.14, 0.18];

export function Numbers() {
  return (
    <section id="results" className="scroll-mt-20 bg-white text-[#0a0a0a]">
      <div className="page py-28">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-black/15 pb-8">
          <Rise>
            <h2 className="max-w-[18ch] text-[clamp(30px,3.4vw,44px)] leading-[1.06] font-medium tracking-[-0.035em]">
              When it answers, it's right. When it isn't sure, it says so.
            </h2>
          </Rise>
          <a
            href={evalUrl}
            className="inline-flex items-center gap-1 text-[15px] text-black/70 hover:text-black"
          >
            Read the eval report
            <ChevronRight className="size-4" aria-hidden="true" />
          </a>
        </div>
        <div className="grid gap-x-8 gap-y-14 pt-14 sm:grid-cols-2 lg:grid-cols-4">
          {numbers.map((n, i) => (
            <Rise key={n.label} delay={stagger[i]}>
              <div className="text-[clamp(56px,6vw,88px)] leading-none font-medium tracking-[-0.05em]">
                {n.roll ? <Roll value={n.value} delay={stagger[i]} /> : n.value}
                {n.unit && (
                  <span className="text-black/35">
                    <Roll value={n.unit} delay={stagger[i] + 0.1} />
                  </span>
                )}
              </div>
              <p className="mt-5 max-w-[24ch] text-sm leading-snug text-black/60">{n.label}</p>
            </Rise>
          ))}
        </div>
        <p className="mt-14 text-sm text-black/50">
          From bankai eval on 34 held-out cases: 97.1% verdict accuracy, 76.5% answered, 92.9% on
          real photos alone.
        </p>
      </div>
    </section>
  );
}

export function Cta() {
  return (
    <section className="grid md:grid-cols-2">
      <a
        href={appUrl}
        className="group relative isolate flex min-h-[420px] flex-col overflow-hidden p-10 text-white sm:p-12"
      >
        <img
          src="/bankai/hero-site.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-10 size-full object-cover brightness-75 transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <h2 className="text-2xl font-medium tracking-[-0.02em]">Try it on Project Alpha</h2>
        <p className="mt-3 max-w-[34ch] text-[17px] leading-relaxed text-white/80">
          Pick a sample unit or a voice note in the hosted app and follow the verdict back to the
          drawing.
        </p>
        <span className="mt-auto flex items-center justify-between pt-12 text-sm font-medium">
          Open the app
          <ChevronRight
            className="size-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </span>
      </a>
      <div className="flex min-h-[420px] flex-col bg-black p-10 text-white sm:p-12">
        <h2 className="text-2xl font-medium tracking-[-0.02em]">Plug it into your agent</h2>
        <p className="mt-3 max-w-[38ch] text-[17px] leading-relaxed text-white/70">
          One command adds Bankai's MCP server to Claude Code. Any MCP client works the same way.
        </p>
        <div className="mt-8 flex items-center gap-3 rounded-lg border border-white/12 bg-white/5 py-2 pr-2 pl-4">
          <code className="min-w-0 flex-1 font-mono text-[13px] [overflow-wrap:anywhere] text-white/85">
            <span className="text-primary">$</span> {mcpCommand}
          </code>
          <CopyButton text={mcpCommand} />
        </div>
        <a
          href={repository}
          className="group mt-auto flex items-center justify-between pt-12 text-sm font-medium"
        >
          Read the code
          <ChevronRight
            className="size-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </a>
      </div>
    </section>
  );
}

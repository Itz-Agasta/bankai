import { VerificationWalkthrough } from "@/components/verification-walkthrough";
import { evalUrl, mcpCommand } from "@/content";

export function Walkthrough() {
  return (
    <section id="walkthrough" className="page scroll-mt-24 pb-28">
      <h2 className="max-w-[44ch] text-[22px] font-medium tracking-[-0.02em]">
        Watch a check. <span className="text-faint">Four things that go wrong at the pad.</span>
      </h2>
      <div className="mt-8">
        <VerificationWalkthrough />
      </div>
    </section>
  );
}

export function AmberThread() {
  return (
    <section
      id="amber"
      className="scroll-mt-24 border-y border-line bg-[radial-gradient(50%_70%_at_75%_50%,#071910,#000_70%)]"
    >
      <div className="page grid items-center gap-14 py-28 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="min-w-0">
          <h2 className="text-[clamp(30px,3.6vw,44px)] leading-[1.08] font-semibold tracking-[-0.035em]">
            Supers already text Amber. Now Amber can look.
          </h2>
          <p className="mt-5 max-w-[46ch] text-[17px] text-muted-foreground">
            Bankai isn't another app for the super. It's a tool Amber calls over MCP, in the thread
            the crew already uses, and it answers with the drawing cited.
          </p>
          <p className="mt-3.5 text-sm text-faint">
            Shown as it would work in Round 2. Today it runs through our phone app or any MCP
            client.
          </p>
          <code className="mt-7 block overflow-x-auto rounded-[10px] border border-line bg-black/60 px-3.5 py-3 font-mono text-[13px] break-all">
            <span className="text-primary">$</span> {mcpCommand}
          </code>
        </div>
        <figure
          aria-label="Example thread: a super tells Amber GEN-1 is set, Amber checks with Bankai and says to hold the lift"
          className="overflow-hidden rounded-[18px] border border-white/10 bg-[#0b0b0b] shadow-[0_40px_120px_-30px_rgb(62_207_142/0.3)]"
        >
          <div className="flex items-center gap-2.5 border-b border-white/6 px-4.5 py-3.5">
            <span className="grid size-6.5 place-items-center rounded-[7px] bg-[#2a2a2a] text-xs font-semibold">
              A
            </span>
            <span className="text-sm font-medium">Amber</span>
            <span className="text-[13px] text-faint">Project Alpha</span>
          </div>
          <div className="flex flex-col gap-3.5 px-4.5 py-5 text-sm">
            <p className="max-w-[75%] self-end rounded-[14px_14px_4px_14px] bg-[#1e1e1e] px-3.5 py-2.5">
              GEN-1 is set. Pic attached.
            </p>
            <div className="flex flex-col gap-1.5 font-mono text-xs text-white/50">
              <span>
                <span className="text-primary">●</span> bankai · verify_equipment
              </span>
              <span className="pl-4">reading nameplate · PO-1001 L1 · SUB-01 · E-201</span>
            </div>
            <div className="max-w-[85%] rounded-[14px_14px_14px_4px] border border-primary/25 bg-[#101410] px-3.5 py-3">
              Hold the lift. That's the right generator on the wrong pad. E-201 rev C moved GEN-1 to
              Pad B on Oct 2.
              <div className="mt-2.5 flex flex-wrap gap-1.5 font-mono text-[11px]">
                {["E-201 rev C", "PO-1001 L1", "SUB-01"].map((c) => (
                  <span key={c} className="rounded-md bg-white/6 px-2 py-0.5">
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </figure>
      </div>
    </section>
  );
}

const stats = [
  {
    value: "0",
    unit: " / 26",
    label: "Wrong answers",
    note: "of the 26 held-out cases it answered",
  },
  { value: "8", label: "Sent to a person", note: "out of 34 held-out cases" },
  { value: "0", label: "Invented values", note: "across every split", accent: true },
  { value: "~1¢", label: "Per check", note: "$0.0098 and 8.5 s, two photos, live" },
];

export function Results() {
  return (
    <section id="results" className="page scroll-mt-24 py-28">
      <h2 className="text-[22px] font-medium tracking-[-0.02em]">
        When it answers, it's right.{" "}
        <span className="text-faint">When it isn't sure, it says so.</span>
      </h2>
      <div className="mt-8 grid grid-cols-2 overflow-hidden rounded-2xl border border-line lg:grid-cols-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="border-line p-7 not-last:border-r max-lg:nth-2:border-r-0 max-lg:nth-[-n+2]:border-b"
          >
            <div
              className={`text-[52px] leading-none font-medium tracking-[-0.05em] ${s.accent ? "text-primary" : ""}`}
            >
              {s.value}
              {s.unit && <span className="text-[28px] text-faint">{s.unit}</span>}
            </div>
            <div className="mt-3 text-[15px]">{s.label}</div>
            <p className="mt-0.5 text-[13px] text-faint">{s.note}</p>
          </div>
        ))}
      </div>
      <p className="mt-3.5 text-[13px] text-faint">
        From bankai eval on the held-out split: 97.1% verdict accuracy, 76.5% coverage, 92.9% on
        real photos alone.{" "}
        <a href={evalUrl} className="text-white/75 underline underline-offset-3 hover:text-white">
          Full report
        </a>
      </p>
    </section>
  );
}

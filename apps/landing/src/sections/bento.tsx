import { Check, Mic, Package, ScanLine, SquareTerminal, TrendingUp } from "lucide-react";
import type { ReactNode } from "react";
import { mcpCommand, mcpTools } from "@/content";
import { cn } from "@/lib/utils";
import { PadDrawing, RetakeDrawing, Waveform } from "./bento-art";

function Cell({
  icon,
  title,
  children,
  className,
  art,
}: {
  icon: ReactNode;
  title: string;
  children: ReactNode;
  className?: string;
  art?: ReactNode;
}) {
  return (
    <article
      className={cn("cell flex min-h-[300px] flex-col", className)}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
    >
      <div className="relative z-10 px-7 pt-6">
        <h3 className="flex items-center gap-2.5 text-[17px] font-medium [&_svg]:size-[18px] [&_svg]:stroke-[1.6]">
          {icon}
          {title}
        </h3>
        <p className="cell-copy mt-2.5 max-w-[36ch] text-[15px] leading-normal text-faint">
          {children}
        </p>
      </div>
      {art}
    </article>
  );
}

const DashedCircle = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
    <circle cx="12" cy="12" r="9" strokeDasharray="3 3" />
  </svg>
);

export function Bento() {
  return (
    <section id="product" className="page scroll-mt-24 py-28">
      <h2 className="max-w-[36ch] text-[22px] font-medium tracking-[-0.02em]">
        One site walk, four checks.{" "}
        <span className="text-faint">Each answer cites the record it came from.</span>
      </h2>
      <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        <Cell
          className="min-h-[470px] sm:col-span-2 sm:min-h-[620px] lg:row-span-2"
          icon={<ScanLine />}
          title="Verify equipment"
          art={<PadDrawing />}
        >
          Reads the nameplate, then checks{" "}
          <b>the PO line, the approved submittal and the drawing revision in force.</b>
        </Cell>

        <Cell
          className="sm:col-span-2"
          icon={<Package />}
          title="Check deliveries"
          art={
            <div className="relative mt-auto mb-6 ml-7 -mr-10 flex flex-col gap-2 pt-6">
              <div className="flex gap-2">
                <span className="chip text-muted-foreground">UPS-3 · PO-1002 L2</span>
                <span className="chip">
                  UPS module <span className="text-primary">seen</span>
                </span>
                <span className="chip">
                  bypass panel <span className="text-primary">seen</span>
                </span>
              </div>
              <div className="flex pl-16">
                <span className="chip border-dashed border-flag/60 text-flag">
                  battery cabinet missing
                </span>
              </div>
            </div>
          }
        >
          Compares <b>what arrived with every component on the PO line</b>, and names what's short.
        </Cell>

        <Cell icon={<Mic />} title="Site notes" art={<Waveform />}>
          Talk on the walk. <b>Each claim is checked</b> and pinned to the second it was said.
        </Cell>

        <Cell icon={<DashedCircle />} title="Needs a person" art={<RetakeDrawing />}>
          Glare on the plate? <b>No guess.</b> It says what to retake.
        </Cell>

        <Cell
          icon={<Check />}
          title="You approve"
          art={
            <div className="relative mx-7 mt-auto mb-6 flex flex-col gap-2.5 pt-6">
              <div className="rounded-[10px] border border-line bg-[#111] px-3 py-2.5 font-mono text-xs">
                UPS-3 · battery cabinet missing
              </div>
              <div className="flex gap-2 text-[13px] font-medium" aria-hidden="true">
                <span className="flex h-9 flex-1 items-center justify-center rounded-[9px] bg-white text-black">
                  Approve
                </span>
                <span className="flex h-9 flex-1 items-center justify-center rounded-[9px] border border-white/12">
                  Decline
                </span>
              </div>
            </div>
          }
        >
          Bankai proposes record updates. <b>Nothing is written</b> until someone taps approve.
        </Cell>

        <Cell
          icon={<TrendingUp />}
          title="Feeds Foreman"
          art={
            <pre className="relative mt-auto mb-6 ml-7 -mr-8 rounded-[10px] border border-line bg-[#070707] px-3.5 py-3 font-mono text-xs leading-relaxed text-muted-foreground">
              {'"install_readiness": {\n  "status": '}
              <span className="text-flag">"blocked"</span>
              {',\n  "blockers": ['}
              <span className="text-primary">"location"</span>
              {"]\n}"}
            </pre>
          }
        >
          Every verdict carries <b>install_readiness</b>. A fact seen on site beats a tracking feed.
        </Cell>

        <Cell
          className="bg-[radial-gradient(90%_120%_at_100%_100%,rgb(62_207_142/0.13),#0a0a0a_60%)] sm:col-span-2"
          icon={<SquareTerminal />}
          title="One MCP server, five tools"
          art={
            <div className="relative mx-7 mt-auto mb-6 flex flex-col gap-3 pt-6">
              <div className="flex flex-wrap gap-1.5">
                {mcpTools.map((name) => (
                  <span
                    key={name}
                    className={cn(
                      "chip",
                      name === "apply_update" && "border-primary/50 text-primary",
                    )}
                  >
                    {name}
                  </span>
                ))}
              </div>
              <code className="block overflow-x-auto rounded-[10px] border border-line bg-black/60 px-3.5 py-3 font-mono text-[13px] break-all">
                <span className="text-primary">$</span> {mcpCommand}
              </code>
            </div>
          }
        >
          The phone app and Amber get <b>the same JSON</b>. Only apply_update writes, and only with
          a person's sign-off.
        </Cell>
      </div>
    </section>
  );
}

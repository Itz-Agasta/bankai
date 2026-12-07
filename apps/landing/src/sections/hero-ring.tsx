import { Boxes, ClipboardCheck, Map, ScanEye, TrendingUp, Truck } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { bankaiCalls, tools } from "@/content";
import { cn } from "@/lib/utils";

const icons: Record<string, typeof Boxes> = {
  "Supply Chain": Boxes,
  OFCI: ClipboardCheck,
  "Last Mile": Truck,
  Atlas: Map,
  Foreman: TrendingUp,
  Bankai: ScanEye,
};

function useBankaiCall(active: boolean) {
  const [state, setState] = useState({ index: 0, answered: !active });
  useEffect(() => {
    if (!active) return;
    let index = 0;
    let timer = 0;
    const loop = () => {
      setState({ index, answered: false });
      timer = window.setTimeout(() => {
        setState({ index, answered: true });
        index = (index + 1) % bankaiCalls.length;
        timer = window.setTimeout(loop, 3200);
      }, 1100);
    };
    timer = window.setTimeout(loop, 1800);
    return () => window.clearTimeout(timer);
  }, [active]);
  return state;
}

function BankaiCard({ reduced }: { reduced: boolean }) {
  const { index, answered } = useBankaiCall(!reduced);
  const call = bankaiCalls[index];
  const ok = call.status === "confirmed";
  return (
    <div className="w-[300px] rounded-2xl border border-primary/50 bg-[#06120c]/95 p-4 shadow-[0_0_60px_-12px_rgb(62_207_142/0.55)]">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs text-primary">See</span>
        <span className="size-2 rounded-full bg-primary shadow-[0_0_10px_2px_rgb(62_207_142/0.7)]" />
      </div>
      <div className="mt-1 flex items-center gap-2 text-[17px] font-medium">
        <ScanEye className="size-[18px] stroke-[1.6]" aria-hidden="true" />
        Bankai
      </div>
      <div className="mt-3 rounded-[10px] border border-white/8 bg-black/50 px-3 py-2.5 font-mono text-[11.5px] leading-relaxed">
        <div className="text-faint">Amber called</div>
        <div className="truncate text-white">
          {call.tool}
          <span className="text-faint">({call.args})</span>
        </div>
        <div className="mt-1.5 flex min-h-5 flex-wrap items-center gap-x-2 gap-y-1">
          {answered ? (
            <>
              <span
                className={cn(
                  "rounded px-1.5",
                  ok ? "bg-primary/15 text-primary" : "bg-flag/15 text-flag",
                )}
              >
                {call.status}
              </span>
              <span className="text-muted-foreground">{call.detail}</span>
            </>
          ) : (
            <span className="text-faint">reading records…</span>
          )}
        </div>
      </div>
    </div>
  );
}

function ToolCard({ name, role, line }: { name: string; role: string; line: string }) {
  const Icon = icons[name] ?? Boxes;
  return (
    <div className="w-[220px] rounded-2xl border border-white/10 bg-[#0a0a0a]/95 p-4">
      <span className="font-mono text-xs text-faint">{role}</span>
      <div className="mt-1 flex items-center gap-2 text-[17px] font-medium">
        <Icon className="size-[18px] stroke-[1.6] text-white/70" aria-hidden="true" />
        {name}
      </div>
      <p className="mt-1.5 text-[13px] leading-snug text-faint">{line}</p>
    </div>
  );
}

// Kaya's tools ride a ring around Amber; Bankai joins the empty place and shows its live calls.
export function HeroRing({ reduced }: { reduced: boolean }) {
  const stage = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const [joined, setJoined] = useState(reduced);
  const count = tools.length;
  const bankai = count - 1;

  useEffect(() => {
    if (reduced) return;
    const id = window.setTimeout(() => setJoined(true), 1200);
    return () => window.clearTimeout(id);
  }, [reduced]);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    let rotation = 0;
    const born = performance.now();
    let velocity = 0;
    let dragging = false;
    let lastX = 0;
    let frame = 0;
    const step = (Math.PI * 2) / count;

    const layout = () => {
      const w = el.clientWidth;
      const radius = Math.min(400, w * 0.4);
      cards.current.forEach((card, i) => {
        if (!card) return;
        // Bankai sits at the front when rotation is 0
        const a = (i - bankai) * step + rotation;
        const depth = (Math.cos(a) + 1) / 2;
        const x = Math.sin(a) * radius;
        const y = Math.cos(a) * radius * 0.3 - radius * 0.05;
        const s = 0.5 + 0.5 * depth;
        card.style.transform = `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${s.toFixed(3)})`;
        card.style.filter = `brightness(${(0.25 + 0.75 * depth ** 1.6).toFixed(3)})`;
        card.style.zIndex = String(Math.round(depth * 100));
      });
    };

    const tick = () => {
      if (!dragging) {
        // drift, and linger while Bankai faces the viewer
        const toFront = Math.atan2(Math.sin(rotation), Math.cos(rotation));
        const near = Math.abs(toFront) < 0.35;
        velocity *= 0.92;
        const settling = performance.now() - born < 5200;
        rotation += velocity + (reduced || settling ? 0 : near ? 0.0009 : 0.0042);
      }
      layout();
      frame = requestAnimationFrame(tick);
    };
    const down = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      el.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      velocity = (e.clientX - lastX) * 0.005;
      lastX = e.clientX;
      rotation += velocity;
    };
    const up = () => (dragging = false);
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    if (reduced) layout();
    else frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
    };
  }, [reduced, count, bankai]);

  return (
    <div
      ref={stage}
      className="relative h-[460px] w-full cursor-grab lg:-ml-[4%] lg:w-[124%] touch-pan-y select-none active:cursor-grabbing"
      aria-label="Kaya's tools around Amber, with Bankai as the one that sees the site"
      role="img"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 600 160"
        className="absolute top-1/2 left-1/2 w-[86%] -translate-x-1/2 -translate-y-[30%]"
      >
        <ellipse
          cx="300"
          cy="80"
          rx="290"
          ry="78"
          fill="none"
          stroke="rgb(255 255 255 / 0.12)"
          strokeDasharray="4 6"
        />
      </svg>
      <div className="absolute top-1/2 left-1/2 z-[40] -translate-x-1/2 -translate-y-[340%] rounded-full whitespace-nowrap border border-white/15 bg-black/70 px-3.5 py-1.5 text-[13px] backdrop-blur-md">
        <span className="mr-2 inline-block size-1.5 rounded-full bg-white align-middle" />
        Amber, Kaya's agent
      </div>
      {tools.map((tool, i) => (
        <div
          key={tool.name}
          ref={(node) => {
            cards.current[i] = node;
          }}
          className="absolute top-1/2 left-1/2 will-change-transform"
        >
          {tool.see ? (
            <div className="relative">
              <div
                aria-hidden="true"
                className={cn(
                  "absolute inset-0 rounded-2xl border border-dashed border-primary/60 transition-opacity duration-500",
                  joined && "opacity-0",
                )}
              />
              <div
                className={cn(
                  "transition-[translate,opacity] duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)]",
                  joined ? "translate-y-0 opacity-100" : "-translate-y-40 opacity-0",
                )}
              >
                <BankaiCard reduced={reduced} />
              </div>
            </div>
          ) : (
            <ToolCard {...tool} />
          )}
        </div>
      ))}
    </div>
  );
}

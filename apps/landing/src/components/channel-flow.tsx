import { Pause, Play, SkipForward } from "lucide-react";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "@/lib/motion";

const inputs = [
  "Field photo",
  "Voice note",
  "Purchase orders",
  "Submittals",
  "Drawings",
  "Schedule",
];

const scenarios = [
  {
    verdict: "Install blocked",
    evidence: "PAD-B required",
    details: [
      "GEN-1 nameplate",
      "Observed on PAD-A",
      "PO-1001",
      "Approved model",
      "E-201 · revision C",
      "Install sequence",
    ],
  },
  {
    verdict: "Partial delivery",
    evidence: "Cabinet missing",
    details: [
      "UPS-3 nameplate",
      "Module + bypass",
      "PO-1002",
      "Liebert EXL S1",
      "E-401 · revision B",
    ],
  },
  {
    verdict: "Needs a human",
    evidence: "Retake nameplate",
    details: ["Glare on plate", "GEN-YARD-2"],
  },
];

const cycleSeconds = 7;

function FlowText({
  path,
  text,
  delay,
  outbound = false,
}: {
  path: string;
  text: string;
  delay?: string;
  outbound?: boolean;
}) {
  return (
    <text
      opacity="0"
      textAnchor="middle"
      className={outbound ? "channel-text channel-output" : "channel-text"}
    >
      <animate
        attributeName="opacity"
        values="0;1;1;0;0"
        keyTimes={outbound ? "0;0.06;0.28;0.42;1" : "0;0.12;0.48;0.63;1"}
        dur={`${cycleSeconds}s`}
        begin={delay}
        repeatCount="indefinite"
      />
      <textPath href={`#${path}`} startOffset="0%">
        {text}
        <animate
          attributeName="startOffset"
          values="3%;95%;95%"
          keyTimes={outbound ? "0;0.42;1" : "0;0.63;1"}
          dur={`${cycleSeconds}s`}
          begin={delay}
          repeatCount="indefinite"
        />
      </textPath>
    </text>
  );
}

export function ChannelFlow() {
  const frame = useRef<HTMLElement>(null);
  const drawing = useRef<SVGSVGElement>(null);
  const id = useId();
  const visible = useInView(frame, false, "0px 0px -32px");
  const reducedMotion = useReducedMotion();
  const [entered, setEntered] = useState(false);
  const [paused, setPaused] = useState(false);
  const [width, setWidth] = useState(600);
  const [cycle, setCycle] = useState(0);
  const [announcement, setAnnouncement] = useState("");
  const scenario = scenarios[cycle % scenarios.length];

  useLayoutEffect(() => {
    const element = frame.current;
    if (!element) return;
    const measure = () => setWidth(Math.max(260, element.clientWidth));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (visible && reducedMotion) setEntered(true);
  }, [reducedMotion, visible]);

  useLayoutEffect(() => {
    const svg = drawing.current;
    if (!svg) return;

    let timer: number;
    const syncVerdict = () => {
      const time = svg.getCurrentTime();
      const currentCycle = Math.floor(time / cycleSeconds);
      if (currentCycle !== cycle) setCycle(currentCycle);
      const nextCycleAt = (currentCycle + 1) * cycleSeconds;
      timer = window.setTimeout(syncVerdict, Math.max(30, (nextCycleAt - time) * 1000));
    };
    const update = () => {
      window.clearTimeout(timer);
      if (entered && visible && !paused && !reducedMotion && !document.hidden) {
        svg.unpauseAnimations();
        syncVerdict();
      } else {
        svg.pauseAnimations();
      }
    };
    update();
    document.addEventListener("visibilitychange", update);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", update);
    };
  }, [cycle, entered, paused, reducedMotion, visible]);

  const nextScenario = () => {
    const next = cycle + 1;
    drawing.current?.setCurrentTime(next * cycleSeconds);
    setCycle(next);
    const selected = scenarios[next % scenarios.length];
    setAnnouncement(`${selected.verdict}. ${selected.evidence}.`);
  };

  const compact = width < 560;
  const inset = compact ? 10 : 28;
  const center = Math.round(width * (compact ? 0.55 : 0.58));
  const radius = compact ? 18 : 26;
  const right = width - inset;
  const firstRow = 32;
  const rowGap = compact ? 41 : 50;
  const lastRow = firstRow + (inputs.length - 1) * rowGap;
  const mid = (firstRow + lastRow) / 2;
  const height = lastRow + 28;
  const exitY = mid - 9;
  const output = `M ${center + radius} ${mid} C ${Math.round(width * 0.71)} ${mid} ${Math.round(width * 0.81)} ${exitY} ${right} ${exitY}`;

  return (
    <figure ref={frame} id="channel-flow" className="channel-flow relative scroll-mt-24">
      <figcaption className="sr-only">
        Bankai combines field evidence and project records. Example verdicts: GEN-1 installation is
        blocked because drawing E-201 revision C requires PAD-B. The UPS-3 delivery is partial
        because its battery cabinet is missing. Glare makes a generator nameplate unreadable, so a
        human needs to review it.
      </figcaption>
      <svg
        ref={drawing}
        data-flow-entering={visible && !entered ? "true" : undefined}
        onAnimationEnd={(event) => {
          if (event.target === event.currentTarget && event.animationName === "flow-reveal") {
            setEntered(true);
          }
        }}
        width="100%"
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        aria-hidden="true"
        className="block font-mono"
      >
        {inputs.map((label, index) => {
          const path = `${id}-input-${index}`;
          const y = firstRow + index * rowGap;
          const lane = `M ${inset} ${y} C ${center * 0.53} ${y} ${center * 0.66} ${mid} ${center - radius} ${mid}`;
          const detail = scenario.details[index];
          return (
            <g key={label}>
              <path id={path} d={lane} className="channel-line" />
              <circle cx={inset} cy={y} r="2.5" className="channel-dot" />
              <text x={inset} y={y - 12} className="channel-label">
                {label}
              </text>
              {!reducedMotion && (
                <FlowText path={path} text={detail ?? ""} delay={`${index * 0.24}s`} />
              )}
            </g>
          );
        })}
        <path id={`${id}-output`} d={output} className="channel-line channel-result-line" />
        <circle cx={right} cy={exitY} r="2.5" className="channel-dot" />
        <text x={right} y={exitY - 17} textAnchor="end" className="channel-label">
          Bankai verdict
        </text>
        <text x={right} y={exitY + 23} textAnchor="end" className="channel-text channel-output">
          {scenario.verdict}
        </text>
        {!reducedMotion && (
          <FlowText path={`${id}-output`} text={scenario.evidence} delay="3.7s" outbound />
        )}
        <circle cx={center} cy={mid} r={radius + 5} className="channel-ring" />
        <circle cx={center} cy={mid} r={radius} className="channel-node" />
        <image
          href="/bankai/favicon.svg?v=green"
          x={center - 12}
          y={mid - 12}
          width="24"
          height="24"
          className="bankai-mark"
        />
        <text x={center} y={mid + radius + 20} textAnchor="middle" className="channel-label">
          Bankai
        </text>
      </svg>
      <span role="status" className="sr-only">
        {announcement}
      </span>
      <div className="absolute top-0 right-0 flex sm:right-4">
        {!reducedMotion && (
          <button
            type="button"
            aria-label={paused ? "Play workflow animation" : "Pause workflow animation"}
            onClick={() => setPaused((previous) => !previous)}
            className="grid size-9 place-items-center text-[#92b9a3] hover:text-foreground"
          >
            {paused ? (
              <Play aria-hidden="true" className="size-3.5" />
            ) : (
              <Pause aria-hidden="true" className="size-3.5" />
            )}
          </button>
        )}
        <button
          type="button"
          aria-label="Next example verdict"
          onClick={nextScenario}
          className="grid size-9 place-items-center text-[#92b9a3] hover:text-foreground"
        >
          <SkipForward aria-hidden="true" className="size-3.5" />
        </button>
      </div>
    </figure>
  );
}

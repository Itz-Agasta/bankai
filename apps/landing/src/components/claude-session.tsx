import { Pause, Play, RotateCcw, Terminal } from "lucide-react";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "@/lib/motion";

type Segment = [text: string, tone?: string];

function line(
  parts: Segment[],
  options: { delay?: number; pace?: number; indent?: boolean; gap?: boolean } = {},
) {
  let length = 0;
  const segments = parts.map(([text, tone]) => {
    const start = length;
    length += text.length;
    return { text, tone, start, end: length };
  });
  return { segments, length, delay: 85, pace: 17, ...options };
}

const green = "text-primary";
const muted = "text-muted-foreground";
const amber = "text-amber-300";

function prompt(text: string) {
  return line([["> ", green], [text]], { gap: true, delay: 230, pace: 29 });
}

function tool(text: string) {
  return line([[`⏺ bankai - ${text}`, green]], { delay: 420 });
}

const lines = [
  line(
    [["$ ", muted], ["claude mcp add --transport http bankai https://bankai-api.vyse.site/mcp"]],
    { delay: 570, pace: 24 },
  ),
  prompt("Check these photos of the generator on PAD-D"),
  tool('verify_equipment (location: "PAD-D")'),
  line(
    [
      ["FLAGGED ", `font-semibold ${amber}`],
      ["GEN-3", "font-semibold"],
    ],
    { indent: true },
  ),
  line([["✓ ", green], ["spec · ratings match "], ["— PO-1001#L3", muted]], { indent: true }),
  line(
    [
      ["✗ substitution", amber],
      [" · Caterpillar 3512B instead of Cummins C1250D5P, rejected in SUB-91 "],
      ["— PO-1001#L3 · SUB-91 · nameplate", muted],
    ],
    { indent: true },
  ),
  line([["✓ ", green], ["location · at designed location "], ["— E-201 rev C", muted]], {
    indent: true,
  }),
  line([["? ", muted], ["completeness · components not observed"]], { indent: true }),
  line([["install: blocked (substitution)", amber]], { indent: true, delay: 1550 }),
  prompt("Process my site note"),
  tool("process_site_note"),
  line([["heard 0.0s–2.9s ", muted], ["“The battery cabinet for ups three is missing.”"]], {
    indent: true,
  }),
  line([["proposed ", muted], ["PO-1002#L2 issues: “battery cabinet missing”"]], { indent: true }),
  line([["nothing written yet", amber]], { indent: true, delay: 1750 }),
  prompt("Approve it, I’m SUPT-01"),
  tool("apply_update"),
  line([["✓ approved by SUPT-01, written to audit log", green]], { indent: true, delay: 420 }),
];

const controlClass =
  "inline-flex min-h-9 items-center gap-1.5 px-2 text-muted-foreground hover:text-primary focus-visible:outline-2 focus-visible:outline-primary";
const start = { row: 0, column: 0 };
const end = { row: lines.length, column: 0 };

export function ClaudeSession({ ready }: { ready: boolean }) {
  const panel = useRef<HTMLElement>(null);
  const transcript = useRef<HTMLDivElement>(null);
  const followOutput = useRef(false);
  const elapsed = useRef(0);
  const transcriptId = useId();
  const inView = useInView(panel);
  const reducedMotion = useReducedMotion();
  const [position, setPosition] = useState(start);
  const [paused, setPaused] = useState(false);
  const { row, column } = position;
  const complete = row === lines.length;
  const running = ready && inView && !reducedMotion && !paused && !complete;

  useEffect(() => {
    if (!running) return;

    const current = lines[row];
    const typingDuration = current.length * current.pace;
    let lastTick = performance.now();
    let timer: number;

    const tick = () => {
      const now = performance.now();
      const previous = elapsed.current;
      elapsed.current += now - lastTick;
      lastTick = now;

      if (previous < typingDuration && elapsed.current >= typingDuration) {
        elapsed.current = typingDuration;
      }
      if (elapsed.current >= typingDuration + current.delay) {
        const element = transcript.current;
        followOutput.current =
          !!element && element.scrollHeight - element.clientHeight - element.scrollTop < 12;
        elapsed.current = 0;
        setPosition({ row: row + 1, column: 0 });
        return;
      }

      const nextColumn = Math.min(current.length, Math.floor(elapsed.current / current.pace));
      setPosition((previousPosition) =>
        previousPosition.column === nextColumn ? previousPosition : { row, column: nextColumn },
      );
      timer = window.setTimeout(tick, current.pace);
    };
    const schedule = () => {
      window.clearTimeout(timer);
      if (document.hidden) return;

      lastTick = performance.now();
      timer = window.setTimeout(tick, current.pace);
    };

    schedule();
    document.addEventListener("visibilitychange", schedule);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [row, running]);

  useLayoutEffect(() => {
    const element = transcript.current;
    if (followOutput.current && element && !reducedMotion) element.scrollTop = element.scrollHeight;
    followOutput.current = false;
  }, [reducedMotion, row]);

  const togglePlayback = () => {
    if (complete) {
      if (transcript.current) transcript.current.scrollTop = 0;
      elapsed.current = 0;
      setPosition(start);
      setPaused(false);
      return;
    }
    setPaused(!paused);
  };
  const showAll = () => {
    setPosition(end);
    transcript.current?.focus({ preventScroll: true });
  };

  const PlaybackIcon = complete ? RotateCcw : paused ? Play : Pause;

  return (
    <figure
      id="claude-demo"
      data-demo="terminal"
      ref={panel}
      className="mt-8 min-w-0 scroll-mt-24 border border-border bg-panel font-mono sm:mt-10"
    >
      <figcaption className="flex flex-wrap items-center justify-between gap-x-4 border-b border-border px-3 py-1 text-xs sm:px-5">
        <span className="inline-flex min-h-9 items-center gap-2 text-muted-foreground">
          <Terminal aria-hidden="true" className="size-4 text-primary" /> Claude Code · Example
          session
        </span>
        {!reducedMotion && (
          <div className="flex flex-wrap items-center gap-1">
            <button
              type="button"
              className={controlClass}
              aria-controls={transcriptId}
              onClick={togglePlayback}
            >
              <PlaybackIcon aria-hidden="true" className="size-3.5" />{" "}
              {complete ? "Replay" : paused ? "Play" : "Pause"}
            </button>
            {!complete && (
              <button
                type="button"
                className={controlClass}
                aria-controls={transcriptId}
                onClick={showAll}
              >
                Show all
              </button>
            )}
          </div>
        )}
      </figcaption>
      <div
        id={transcriptId}
        ref={transcript}
        tabIndex={0}
        role="region"
        aria-label="Claude Code transcript"
        data-lenis-prevent=""
        className="h-[24rem] overflow-y-auto px-3 py-4 text-xs leading-relaxed wrap-anywhere focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary sm:h-[29rem] sm:px-5 sm:text-sm"
      >
        <div className="sr-only">
          {lines.map(({ segments }, index) => (
            <p key={index}>{segments.map(({ text }) => text).join("")}</p>
          ))}
        </div>
        <div aria-hidden="true">
          {lines
            .slice(0, reducedMotion ? lines.length : row + 1)
            .map(({ segments, length, gap, indent }, index) => {
              const active = !reducedMotion && index === row;
              const typed = active ? column : length;
              return (
                <p key={index} className={`${gap ? "mt-4" : ""} ${indent ? "pl-4" : ""}`}>
                  {segments.map(({ text, tone, start, end }) => {
                    const cursor = active && end > column && column >= start;
                    const count = Math.max(0, typed - start);
                    return (
                      <span key={start} className={tone}>
                        {text.slice(0, count)}
                        {cursor && <Caret blinking={false} />}
                        {count < text.length && (
                          <span className="invisible">{text.slice(count)}</span>
                        )}
                      </span>
                    );
                  })}
                  {active && typed === length && <Caret blinking={running} />}
                </p>
              );
            })}
        </div>
      </div>
    </figure>
  );
}

function Caret({ blinking }: { blinking: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`terminal-caret ${blinking ? "terminal-caret-idle" : ""}`}
    />
  );
}

import { useEffect, useRef, useState } from "react";
import { useLocation } from "wouter";
import { Waveform } from "@/components/walk/waveform";
import { LocationPicker } from "@/components/location-picker";
import { useElapsed } from "@/hooks/use-elapsed";
import { useHoldRecorder } from "@/hooks/use-hold-recorder";
import { useSiteLocation } from "@/hooks/use-location";
import { ApiError, api } from "@/lib/api";
import { linkNote, type NoteSlot, seedNote } from "@/lib/notes";
import { spokenVerdict } from "@/lib/present";
import { seedVerdict } from "@/lib/verdicts";
import { browserWalkSupport } from "@/lib/walk-support";

const glass = "glass border border-line bg-canvas/60 backdrop-blur-md";
const MIN_NOTE_MS = 1500;

function speak(text: string) {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  speechSynthesis.speak(new SpeechSynthesisUtterance(text));
}

export function WalkScreen() {
  const [, navigate] = useLocation();
  const video = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [location, setLocation] = useSiteLocation();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const hold = useHoldRecorder(video, stream);
  const elapsed = useElapsed(busy);

  useEffect(() => {
    const support = browserWalkSupport();
    if (!support.ok)
      return navigate(`/capture?reason=${encodeURIComponent(support.reason)}`, { replace: true });
    let live: MediaStream | null = null;
    let gone = false;
    navigator.mediaDevices
      .getUserMedia({ video: { facingMode: "environment", width: { ideal: 1920 } }, audio: true })
      .then((s) => {
        if (gone) return s.getTracks().forEach((t) => t.stop());
        live = s;
        setStream(s);
        if (video.current) video.current.srcObject = s;
      })
      .catch(
        () =>
          gone ||
          navigate(
            `/capture?reason=${encodeURIComponent("Camera or microphone was blocked. Use photos instead.")}`,
            { replace: true },
          ),
      );
    return () => {
      gone = true;
      live?.getTracks().forEach((t) => t.stop());
    };
  }, [navigate]);

  const releasing = useRef(false);
  async function release() {
    if (releasing.current) return;
    releasing.current = true;
    const r = await hold.stop();
    if (!r) {
      releasing.current = false;
      return;
    }
    setBusy(true);
    setError(null);
    // Settle the note on its own so a failed check never leaves an unhandled rejection.
    const note: Promise<NoteSlot> | null =
      r.ms >= MIN_NOTE_MS
        ? api.note(r.audio).then(
            (run) => (seedNote(run), { run }),
            (e: unknown) => ({ error: e instanceof ApiError ? e.message : "Note failed." }),
          )
        : null;
    try {
      const result = await api.verify([r.frame], location ?? undefined);
      const id = seedVerdict(result);
      speak(spokenVerdict(result.verdict));
      void note?.then((slot) => linkNote(id, slot));
      navigate(`/v/${id}`);
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "Check failed. Try again.");
      setBusy(false);
    } finally {
      releasing.current = false;
    }
  }

  const progress = Math.min(1, hold.ms / 15000);
  return (
    <div className="dark relative h-dvh w-full overflow-hidden bg-canvas text-ink">
      <video
        ref={video}
        autoPlay
        playsInline
        muted
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[38%] h-[124px] w-[206px] -translate-x-1/2 -translate-y-1/2"
      >
        {[
          "left-0 top-0 border-l-2 border-t-2 rounded-tl-md",
          "right-0 top-0 border-r-2 border-t-2 rounded-tr-md",
          "left-0 bottom-0 border-l-2 border-b-2 rounded-bl-md",
          "right-0 bottom-0 border-r-2 border-b-2 rounded-br-md",
        ].map((c) => (
          <span key={c} className={`absolute size-[22px] border-ink ${c}`} />
        ))}
      </div>

      <header className="absolute inset-x-0 top-0 flex items-center justify-between px-4 pb-4 pt-[calc(env(safe-area-inset-top,0px)+16px)]">
        <LocationPicker value={location} onChange={setLocation} className={glass} />
      </header>

      {hold.recording ? (
        <div
          className={`absolute left-1/2 top-[52%] -translate-x-1/2 rounded-full px-3 py-1.5 text-xs text-ink-2 ${glass}`}
        >
          <span className="font-mono">{hold.frames} frames</span>
          <span className="px-2 text-faint">/</span>sharpest kept
        </div>
      ) : null}

      <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-4 bg-gradient-to-b from-transparent to-canvas/95 to-40% px-4 pb-[calc(env(safe-area-inset-bottom,0px)+104px)] pt-16">
        {error ? (
          <p role="alert" className="text-center text-sm text-block">
            {error}
          </p>
        ) : null}
        {hold.recording ? (
          <div className="flex items-center gap-3">
            <span className="size-2 rounded-full bg-block" />
            <span className="font-mono text-sm">
              {(hold.ms / 1000).toFixed(0).padStart(1, "0")}s
            </span>
            <Waveform level={hold.level} />
          </div>
        ) : busy ? (
          <span className="font-mono text-sm text-ink-2">Checking… {elapsed}s</span>
        ) : null}
        <button
          type="button"
          aria-label="Hold to talk. Release to check"
          aria-pressed={hold.recording}
          disabled={!stream || busy}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            hold.start();
          }}
          onPointerUp={() => void release()}
          onPointerCancel={() => void release()}
          onKeyDown={(e) => {
            if (e.key === " " && !e.repeat) {
              e.preventDefault();
              hold.start();
            }
          }}
          onKeyUp={(e) => e.key === " " && void release()}
          onContextMenu={(e) => e.preventDefault()}
          className="relative flex size-[88px] touch-none select-none items-center justify-center rounded-full disabled:opacity-40"
        >
          <svg aria-hidden="true" viewBox="0 0 88 88" className="absolute inset-0">
            <circle
              cx="44"
              cy="44"
              r="41"
              fill="none"
              stroke="rgb(255 255 255 / 0.18)"
              strokeWidth="3"
            />
            <circle
              cx="44"
              cy="44"
              r="41"
              fill="none"
              stroke="#EDEEF0"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="257.6"
              style={{
                strokeDashoffset: 257.6 * (1 - progress),
                transition: "stroke-dashoffset 150ms linear",
              }}
              transform="rotate(-90 44 44)"
            />
          </svg>
          <span
            className={`size-[62px] rounded-full bg-ink transition-transform duration-150 ease-[var(--ease-out)] ${hold.recording ? "scale-[0.87]" : ""}`}
          />
        </button>
        <span className="text-[13px] text-muted">
          {hold.recording ? "Release to check" : busy ? "Bankai is checking…" : "Hold to talk"}
        </span>
      </div>
    </div>
  );
}

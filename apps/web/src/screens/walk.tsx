import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "wouter";
import { ConnectionBadge } from "@/components/connection-badge";
import { LocationPicker } from "@/components/location-picker";
import { useElapsed } from "@/hooks/use-elapsed";
import { useHoldRecorder } from "@/hooks/use-hold-recorder";
import { useSiteLocation } from "@/hooks/use-location";
import { ApiError, api } from "@/lib/api";
import { linkNote, seedNote } from "@/lib/notes";
import { spokenVerdict } from "@/lib/present";
import { seedVerdict } from "@/lib/verdicts";
import { browserWalkSupport } from "@/lib/walk-support";

const glass = "border border-white/[0.08] bg-canvas/60 backdrop-blur-md";
const MIN_NOTE_MS = 1500;

function speak(text: string) {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  speechSynthesis.speak(new SpeechSynthesisUtterance(text));
}

function Waveform({ level }: { level: number }) {
  const bars = [0.3, 0.6, 0.9, 0.5, 0.8, 1, 0.55, 0.85, 0.4, 0.7, 0.25, 0.45];
  return (
    <div aria-hidden="true" className="flex h-7 items-center gap-[3px]">
      {bars.map((b, i) => (
        <span
          key={i}
          className="w-[3px] rounded-full bg-ink transition-[height] duration-75"
          style={{ height: `${Math.max(4, b * level * 28)}px` }}
        />
      ))}
    </div>
  );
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
    navigator.mediaDevices
      .getUserMedia({ video: { facingMode: "environment", width: { ideal: 1920 } }, audio: true })
      .then((s) => {
        live = s;
        setStream(s);
        if (video.current) video.current.srcObject = s;
      })
      .catch(() =>
        navigate(
          `/capture?reason=${encodeURIComponent("Camera or microphone was blocked. Use photos instead.")}`,
          { replace: true },
        ),
      );
    return () => live?.getTracks().forEach((t) => t.stop());
  }, [navigate]);

  async function release() {
    const r = await hold.stop();
    if (!r) return;
    setBusy(true);
    setError(null);
    const note = r.ms >= MIN_NOTE_MS ? api.note(r.audio) : null;
    try {
      const result = await api.verify([r.frame], location ?? undefined);
      const id = seedVerdict(result);
      speak(spokenVerdict(result.verdict));
      if (note)
        note
          .then((run) => {
            seedNote(run);
            linkNote(id, { run });
          })
          .catch((e: unknown) =>
            linkNote(id, { error: e instanceof ApiError ? e.message : "Note failed." }),
          );
      navigate(`/v/${id}`);
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "Check failed. Try again.");
      setBusy(false);
    }
  }

  const progress = Math.min(1, hold.ms / 15000);
  return (
    <div className="relative h-dvh w-full overflow-hidden bg-[#111214] text-ink">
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

      <header className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
        <LocationPicker value={location} onChange={setLocation} className={glass} />
        <span className={`flex h-10 items-center rounded-full px-3.5 ${glass}`}>
          <ConnectionBadge className="text-ink-2" />
        </span>
      </header>

      {hold.recording ? (
        <div
          className={`absolute left-1/2 top-[52%] -translate-x-1/2 rounded-full px-3 py-1.5 text-xs text-ink-2 ${glass}`}
        >
          <span className="font-mono">{hold.frames} frames</span>
          <span className="px-2 text-faint">/</span>sharpest kept
        </div>
      ) : null}

      <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-4 bg-gradient-to-b from-transparent to-canvas/95 to-40% px-4 pb-8 pt-16">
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
          <span className="font-mono text-sm text-ink-2">Checking {elapsed}s</span>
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
              strokeDashoffset={257.6 * (1 - progress)}
              transform="rotate(-90 44 44)"
            />
          </svg>
          <span
            className={`rounded-full bg-ink transition-transform duration-150 ${hold.recording ? "size-[54px]" : "size-[62px]"}`}
          />
        </button>
        <span className="text-[13px] text-muted">
          {hold.recording ? "Release to check" : busy ? "Bankai is checking" : "Hold to talk"}
        </span>
        <Link href="/capture" className="px-2.5 py-1.5 text-[13px] text-muted hover:text-ink">
          Use photos instead
        </Link>
      </div>
    </div>
  );
}

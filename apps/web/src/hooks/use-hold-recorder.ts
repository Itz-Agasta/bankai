import { type RefObject, useCallback, useEffect, useRef, useState } from "react";
import { sharpness } from "@/lib/sharpness";

const SAMPLE_MS = 150;
const SMALL_W = 320;

export interface HoldResult {
  frame: Blob;
  audio: Blob;
  ms: number;
  frames: number;
}

export function useHoldRecorder(
  video: RefObject<HTMLVideoElement | null>,
  stream: MediaStream | null,
) {
  const [recording, setRecording] = useState(false);
  const [ms, setMs] = useState(0);
  const [frames, setFrames] = useState(0);
  const [level, setLevel] = useState(0);
  const s = useRef<{
    rec: MediaRecorder;
    chunks: Blob[];
    best: HTMLCanvasElement;
    bestScore: number;
    frames: number;
    start: number;
    timer: number;
    raf: number;
    ctx: AudioContext;
  } | null>(null);

  const start = useCallback(() => {
    const v = video.current;
    if (
      !v ||
      !stream ||
      s.current ||
      v.readyState < HTMLMediaElement.HAVE_CURRENT_DATA ||
      !v.videoWidth ||
      !v.videoHeight
    )
      return;
    const rec = new MediaRecorder(new MediaStream(stream.getAudioTracks()));
    const chunks: Blob[] = [];
    rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
    rec.start();
    const small = document.createElement("canvas");
    small.width = SMALL_W;
    small.height = Math.round((SMALL_W * v.videoHeight) / Math.max(1, v.videoWidth));
    const sctx = small.getContext("2d", { willReadFrequently: true })!;
    const best = document.createElement("canvas");
    best.width = v.videoWidth;
    best.height = v.videoHeight;
    const ctx = new AudioContext();
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 512;
    ctx.createMediaStreamSource(stream).connect(analyser);
    const buf = new Uint8Array(analyser.fftSize);
    const state = {
      rec,
      chunks,
      best,
      bestScore: -1,
      frames: 0,
      start: performance.now(),
      timer: 0,
      raf: 0,
      ctx,
    };
    const sample = () => {
      sctx.drawImage(v, 0, 0, small.width, small.height);
      const score = sharpness(sctx.getImageData(0, 0, small.width, small.height));
      state.frames++;
      if (score > state.bestScore) {
        state.bestScore = score;
        best.getContext("2d")!.drawImage(v, 0, 0, best.width, best.height);
      }
      setFrames(state.frames);
      setMs(performance.now() - state.start);
    };
    const meter = () => {
      analyser.getByteTimeDomainData(buf);
      let sum = 0;
      for (const b of buf) sum += ((b - 128) / 128) ** 2;
      setLevel(Math.min(1, Math.sqrt(sum / buf.length) * 4));
      state.raf = requestAnimationFrame(meter);
    };
    sample();
    state.timer = window.setInterval(sample, SAMPLE_MS);
    state.raf = requestAnimationFrame(meter);
    s.current = state;
    setRecording(true);
    navigator.vibrate?.(10);
  }, [video, stream]);

  const halt = (state: NonNullable<typeof s.current>) => {
    clearInterval(state.timer);
    cancelAnimationFrame(state.raf);
    void state.ctx.close();
  };

  useEffect(
    () => () => {
      const state = s.current;
      s.current = null;
      if (!state) return;
      halt(state);
      if (state.rec.state !== "inactive") state.rec.stop();
    },
    [],
  );

  const stop = useCallback(async (): Promise<HoldResult | null> => {
    const state = s.current;
    if (!state) return null;
    s.current = null;
    const ms = performance.now() - state.start;
    halt(state);
    setRecording(false);
    setLevel(0);
    setMs(0);
    setFrames(0);
    navigator.vibrate?.(10);
    const audio = await new Promise<Blob>((resolve) => {
      const done = () =>
        resolve(new Blob(state.chunks, { type: state.rec.mimeType || "audio/webm" }));
      if (state.rec.state === "inactive") return done();
      state.rec.onstop = done;
      state.rec.stop();
    });
    const frame = await new Promise<Blob | null>((resolve) =>
      state.best.toBlob(resolve, "image/jpeg", 0.92),
    );
    if (!frame) return null;
    return { frame, audio, ms, frames: state.frames };
  }, []);

  return { start, stop, recording, ms, frames, level };
}

import { useCallback, useEffect, useRef, useState } from "react";

type Live = { rec: MediaRecorder; chunks: Blob[]; stream: MediaStream };

const release = (stream: MediaStream) => stream.getTracks().forEach((t) => t.stop());

export function useRecorder() {
  const [recording, setRecording] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const live = useRef<Live | null>(null);
  const starting = useRef(false);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      const cur = live.current;
      live.current = null;
      if (cur) {
        if (cur.rec.state !== "inactive") cur.rec.stop();
        release(cur.stream);
      }
    };
  }, []);

  const start = useCallback(async () => {
    if (starting.current || live.current) return;
    starting.current = true;
    setError(null);
    let stream: MediaStream | null = null;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!mounted.current) return release(stream);
      const rec = new MediaRecorder(stream);
      const chunks: Blob[] = [];
      rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
      rec.start();
      live.current = { rec, chunks, stream };
      setRecording(true);
    } catch {
      if (stream) release(stream);
      setError("Microphone was blocked. Pick an audio file instead.");
    } finally {
      starting.current = false;
    }
  }, []);

  const stop = useCallback(
    () =>
      new Promise<Blob | null>((resolve) => {
        const cur = live.current;
        if (!cur) return resolve(null);
        live.current = null;
        setRecording(false);
        const done = () => {
          release(cur.stream);
          resolve(new Blob(cur.chunks, { type: cur.rec.mimeType || "audio/webm" }));
        };
        if (cur.rec.state === "inactive") return done();
        cur.rec.onstop = done;
        cur.rec.stop();
      }),
    [],
  );

  return { start, stop, recording, error };
}

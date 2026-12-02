import { useCallback, useRef, useState } from "react";

export function useRecorder() {
  const [recording, setRecording] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const r = useRef<{ rec: MediaRecorder; chunks: Blob[]; stream: MediaStream } | null>(null);

  const start = useCallback(async () => {
    setError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const rec = new MediaRecorder(stream);
      const chunks: Blob[] = [];
      rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
      rec.start();
      r.current = { rec, chunks, stream };
      setRecording(true);
    } catch {
      setError("Microphone was blocked. Pick an audio file instead.");
    }
  }, []);

  const stop = useCallback(
    () =>
      new Promise<Blob | null>((resolve) => {
        const cur = r.current;
        if (!cur) return resolve(null);
        r.current = null;
        cur.rec.onstop = () => {
          cur.stream.getTracks().forEach((t) => t.stop());
          resolve(new Blob(cur.chunks, { type: cur.rec.mimeType || "audio/webm" }));
        };
        cur.rec.stop();
        setRecording(false);
      }),
    [],
  );

  return { start, stop, recording, error };
}

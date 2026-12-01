import { Microphone, Pause, Play, Stop, Trash, Warning } from "@phosphor-icons/react";
import { Lottie, type LottieHandle } from "lottie-react";
import { useEffect, useRef, useState } from "react";

type RecorderState = "idle" | "recording" | "paused" | "ready";

const VOICE_ANIMATION_URL =
  "https://lottie.host/22519a04-e4cb-4d48-8e3b-0d595a80bd0e/ONIRPpSUxF.json";

function formatTime(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  return `${minutes.toString().padStart(2, "0")}:${(seconds % 60).toString().padStart(2, "0")}`;
}

interface VoiceCaptureProps {
  onChange: (audio: Blob | null) => void;
}

export function VoiceCapture({ onChange }: VoiceCaptureProps) {
  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const audioUrlRef = useRef<string | null>(null);
  const lottieRef = useRef<LottieHandle>(null);
  const mountedRef = useRef(true);
  const startRequestRef = useRef(0);
  const startPendingRef = useRef(false);
  const [state, setState] = useState<RecorderState>("idle");
  const [seconds, setSeconds] = useState(0);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [permissionPending, setPermissionPending] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    if (state !== "recording") return;
    const interval = window.setInterval(() => setSeconds((current) => current + 1), 1000);
    return () => window.clearInterval(interval);
  }, [state]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(media.matches);
    media.addEventListener("change", updatePreference);
    return () => media.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (state === "recording" && !reducedMotion) {
      lottieRef.current?.play();
    } else if (state === "paused") {
      lottieRef.current?.pause();
    } else {
      lottieRef.current?.stop();
    }
  }, [reducedMotion, state]);

  useEffect(
    () => () => {
      mountedRef.current = false;
      startRequestRef.current += 1;
      streamRef.current?.getTracks().forEach((track) => track.stop());
      if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current);
    },
    [],
  );

  const startRecording = async () => {
    if (startPendingRef.current) return;
    setError(null);
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
      setError("Voice recording is not supported in this browser. Use a current mobile browser.");
      return;
    }
    startPendingRef.current = true;
    setPermissionPending(true);
    const requestId = ++startRequestRef.current;
    let stream: MediaStream | null = null;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!mountedRef.current || requestId !== startRequestRef.current) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }
      const activeStream = stream;
      streamRef.current = stream;
      chunksRef.current = [];
      const preferredType = MediaRecorder.isTypeSupported("audio/webm;codecs=opus")
        ? "audio/webm;codecs=opus"
        : undefined;
      const recorder = new MediaRecorder(stream, preferredType ? { mimeType: preferredType } : {});
      recorderRef.current = recorder;
      recorder.addEventListener("dataavailable", (event) => {
        if (event.data.size) chunksRef.current.push(event.data);
      });
      recorder.addEventListener("stop", () => {
        const blob = new Blob(chunksRef.current, {
          type: recorder.mimeType || "audio/webm",
        });
        if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current);
        const url = URL.createObjectURL(blob);
        audioUrlRef.current = url;
        setAudioUrl(url);
        onChange(blob);
        setState("ready");
        activeStream.getTracks().forEach((track) => track.stop());
      });
      recorder.start(500);
      onChange(null);
      setAudioUrl(null);
      setSeconds(0);
      setState("recording");
    } catch (cause) {
      stream?.getTracks().forEach((track) => track.stop());
      if (!mountedRef.current) return;
      const denied = cause instanceof DOMException && cause.name === "NotAllowedError";
      setError(
        denied
          ? "Microphone access was blocked. Allow it in browser settings, then try again."
          : "The microphone could not start. Check that another app is not using it.",
      );
    } finally {
      startPendingRef.current = false;
      if (mountedRef.current) setPermissionPending(false);
    }
  };

  const pauseOrResume = () => {
    const recorder = recorderRef.current;
    if (!recorder) return;
    if (state === "recording") {
      recorder.pause();
      setState("paused");
    } else if (state === "paused") {
      recorder.resume();
      setState("recording");
    }
  };

  const stopRecording = () => recorderRef.current?.stop();

  const discard = () => {
    if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current);
    audioUrlRef.current = null;
    onChange(null);
    setAudioUrl(null);
    setSeconds(0);
    setState("idle");
  };

  return (
    <section className="voice-note-field" aria-labelledby="voice-title">
      <div className="voice-note-field__header">
        <div>
          <h2 id="voice-title">Voice note</h2>
          <p>Add context about this equipment.</p>
        </div>
        <span>Optional</span>
      </div>

      <div
        className={`recorder recorder--compact ${state === "recording" ? "recorder--active" : ""}`}
      >
        <Lottie
          className="voice-lottie"
          src={VOICE_ANIMATION_URL}
          renderer="svg"
          rendererSettings={{ preserveAspectRatio: "xMidYMid meet" }}
          autoplay={false}
          loop
          lottieRef={lottieRef}
          subscriptions={{
            ready: () => {
              if (state === "recording" && !reducedMotion) lottieRef.current?.play();
            },
          }}
          aria-hidden="true"
        />
        <div className="recorder__time" role="timer" aria-label={`${seconds} seconds recorded`}>
          {formatTime(seconds)}
        </div>
        <p>
          {state === "idle"
            ? "Ready to record"
            : state === "ready"
              ? "Recording ready"
              : state === "paused"
                ? "Recording paused"
                : "Recording site note"}
        </p>

        {state === "idle" ? (
          <button
            className="record-button"
            type="button"
            disabled={permissionPending}
            onClick={startRecording}
          >
            <Microphone aria-hidden="true" weight="fill" />
            {permissionPending ? "Requesting microphone" : "Start recording"}
          </button>
        ) : null}

        {state === "recording" || state === "paused" ? (
          <div className="recorder__controls">
            <button type="button" onClick={pauseOrResume}>
              {state === "paused" ? (
                <Play aria-hidden="true" weight="fill" />
              ) : (
                <Pause aria-hidden="true" weight="fill" />
              )}
              {state === "paused" ? "Resume" : "Pause"}
            </button>
            <button type="button" onClick={stopRecording}>
              <Stop aria-hidden="true" weight="fill" />
              Finish
            </button>
          </div>
        ) : null}

        {state === "ready" && audioUrl ? (
          <div className="recording-ready">
            <audio controls src={audioUrl} preload="metadata">
              Your browser does not support audio playback.
            </audio>
            <button type="button" onClick={discard} aria-label="Discard recording">
              <Trash aria-hidden="true" />
            </button>
          </div>
        ) : null}
      </div>

      {error ? (
        <p className="inline-error" role="alert">
          <Warning aria-hidden="true" weight="fill" />
          {error}
        </p>
      ) : null}
    </section>
  );
}

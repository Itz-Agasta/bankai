import {
  CheckCircle,
  Microphone,
  Pause,
  Play,
  Stop,
  Trash,
  Warning,
  Waveform,
} from "@phosphor-icons/react";
import { useMutation } from "@tanstack/react-query";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useNetworkStatus } from "../hooks/useNetworkStatus";
import { processSiteNote } from "../lib/api";
import { ProposedUpdateApproval } from "./ProposedUpdateApproval";

type RecorderState = "idle" | "recording" | "paused" | "ready";

function formatTime(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  return `${minutes.toString().padStart(2, "0")}:${(seconds % 60).toString().padStart(2, "0")}`;
}

export function VoiceCapture() {
  const online = useNetworkStatus();
  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const audioUrlRef = useRef<string | null>(null);
  const [state, setState] = useState<RecorderState>("idle");
  const [seconds, setSeconds] = useState(0);
  const [audio, setAudio] = useState<Blob | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const note = useMutation({
    mutationFn: () => {
      if (!audio) throw new Error("Record a site note before submitting.");
      return processSiteNote(audio);
    },
  });

  useEffect(() => {
    if (state !== "recording") return;
    const interval = window.setInterval(() => setSeconds((current) => current + 1), 1000);
    return () => window.clearInterval(interval);
  }, [state]);

  useEffect(
    () => () => {
      streamRef.current?.getTracks().forEach((track) => track.stop());
      if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current);
    },
    [],
  );

  const startRecording = async () => {
    setError(null);
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
      setError("Voice recording is not supported in this browser. Use a current mobile browser.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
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
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || "audio/webm" });
        if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current);
        const url = URL.createObjectURL(blob);
        audioUrlRef.current = url;
        setAudio(blob);
        setAudioUrl(url);
        setState("ready");
        stream.getTracks().forEach((track) => track.stop());
      });
      recorder.start(500);
      setAudio(null);
      setAudioUrl(null);
      setSeconds(0);
      setState("recording");
    } catch (cause) {
      const denied = cause instanceof DOMException && cause.name === "NotAllowedError";
      setError(
        denied
          ? "Microphone access was blocked. Allow it in browser settings, then try again."
          : "The microphone could not start. Check that another app is not using it.",
      );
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
    setAudio(null);
    setAudioUrl(null);
    setSeconds(0);
    setState("idle");
    note.reset();
  };

  if (note.data) {
    return (
      <section className="voice-result" aria-live="polite">
        <div className="voice-result__stamp">
          <CheckCircle aria-hidden="true" weight="fill" />
          <div>
            <span>Site note processed</span>
            <strong>{note.data.claims.length} grounded claims</strong>
          </div>
        </div>
        <section className="transcript-panel" aria-labelledby="transcript-title">
          <p>Transcript</p>
          <h1 id="transcript-title">Review what Bankai heard.</h1>
          <blockquote>{note.data.transcript}</blockquote>
        </section>
        <div className="claim-list">
          {note.data.claims.map((claim) => (
            <article className="claim" key={claim.id}>
              <span>{claim.type.replaceAll("_", " ")}</span>
              <p>{claim.text}</p>
              <small>{Math.round(claim.confidence * 100)}% confidence</small>
            </article>
          ))}
        </div>
        {note.data.updates.map((update) => (
          <ProposedUpdateApproval
            key={update.id}
            update={update}
            title={`Change ${update.field.replaceAll("_", " ")} to ${update.new}`}
          />
        ))}
        <button className="button button--dark" type="button" onClick={discard}>
          Record another note
        </button>
      </section>
    );
  }

  if (note.isPending) {
    return (
      <section className="processing-state" aria-live="polite">
        <Waveform className="voice-processing-icon" aria-hidden="true" weight="bold" />
        <p>Processing site note</p>
        <h1>Transcribing audio and grounding each claim.</h1>
        <div className="processing-steps">
          <span className="processing-steps__active">Transcribing audio</span>
          <span>Extracting claims</span>
          <span>Checking grounding</span>
        </div>
      </section>
    );
  }

  return (
    <section className="voice-workspace" aria-labelledby="voice-title">
      <div className="capture-lead">
        <p className="kicker">Voice site note</p>
        <h1 id="voice-title">Say what changed.</h1>
        <p>Name the equipment tag, location, and decision. Do not say a person's name.</p>
      </div>

      <div className={`recorder ${state === "recording" ? "recorder--active" : ""}`}>
        <div className="recorder__meter" aria-hidden="true">
          {Array.from({ length: 28 }, (_, index) => (
            <span key={index} style={{ "--bar": index } as CSSProperties} />
          ))}
        </div>
        <div className="recorder__time" aria-label={`${seconds} seconds recorded`}>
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
          <button className="record-button" type="button" onClick={startRecording}>
            <Microphone aria-hidden="true" weight="fill" />
            Start recording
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

      <div className="voice-guidance">
        <strong>A useful note includes:</strong>
        <span>Equipment tag</span>
        <span>Location</span>
        <span>What changed</span>
      </div>

      {error ? (
        <p className="inline-error" role="alert">
          <Warning aria-hidden="true" weight="fill" />
          {error}
        </p>
      ) : null}
      {note.isError ? (
        <p className="inline-error" role="alert">
          <Warning aria-hidden="true" weight="fill" />
          {note.error instanceof Error
            ? note.error.message
            : "The site note could not be processed."}
        </p>
      ) : null}

      <button
        className="button button--primary voice-submit"
        type="button"
        disabled={!audio || !online}
        onClick={() => note.mutate()}
      >
        Process site note
      </button>
    </section>
  );
}

import {
  Camera,
  Check,
  ImageSquare,
  MapPin,
  Plus,
  ShieldWarning,
  Trash,
  UploadSimple,
  Warning,
} from "@phosphor-icons/react";
import { useMutation } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { useNetworkStatus } from "../hooks/useNetworkStatus";
import { isReplayMode, processSiteNote, verifyEquipment } from "../lib/api";
import { SiteNotePanel } from "./SiteNotePanel";
import { VerdictPanel } from "./VerdictPanel";
import { VoiceCapture } from "./VoiceCapture";

type ShotKind = "Nameplate" | "Full unit" | "Painted tag" | "Extra evidence";
type FacingMode = "environment" | "user";

interface CapturedPhoto {
  id: string;
  kind: ShotKind;
  file: File;
  preview: string;
}

const requiredShots: ShotKind[] = ["Nameplate", "Full unit", "Painted tag"];
const locations = ["PAD-A", "PAD-B", "ROOM-E01", "ROOM-M01"];
const MAX_PHOTO_BYTES = 20 * 1024 * 1024;
const SUPPORTED_PHOTO_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

export function EquipmentCapture() {
  const online = useNetworkStatus();
  const inputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const cameraStreamRef = useRef<MediaStream | null>(null);
  const cameraPendingRef = useRef(false);
  const cameraRequestRef = useRef(0);
  const photoIdRef = useRef(0);
  const initialCameraStartedRef = useRef(false);
  const photosRef = useRef<CapturedPhoto[]>([]);
  const [photos, setPhotos] = useState<CapturedPhoto[]>([]);
  const [selectedKind, setSelectedKind] = useState<ShotKind>("Nameplate");
  const [location, setLocation] = useState("PAD-B");
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const [cameraPending, setCameraPending] = useState(false);
  const [facingMode, setFacingMode] = useState<FacingMode>("environment");
  const [voiceNote, setVoiceNote] = useState<Blob | null>(null);
  const [error, setError] = useState<string | null>(null);
  const verification = useMutation({
    mutationFn: async () => {
      const [equipment, note] = await Promise.all([
        verifyEquipment({
          photos: photos.map((photo) => photo.file),
          location,
        }),
        voiceNote ? processSiteNote(voiceNote) : Promise.resolve(null),
      ]);
      return { equipment, note };
    },
  });

  useEffect(() => {
    photosRef.current = photos;
  }, [photos]);

  useEffect(() => {
    return () => {
      cameraRequestRef.current += 1;
      cameraPendingRef.current = false;
      initialCameraStartedRef.current = false;
      cameraStreamRef.current?.getTracks().forEach((track) => track.stop());
      cameraStreamRef.current = null;
      photosRef.current.forEach((photo) => URL.revokeObjectURL(photo.preview));
    };
  }, []);

  useEffect(() => {
    if (!videoRef.current || !cameraStream) return;
    videoRef.current.srcObject = cameraStream;
    void videoRef.current.play();
  }, [cameraStream]);

  const stopCamera = () => {
    cameraRequestRef.current += 1;
    cameraStreamRef.current?.getTracks().forEach((track) => track.stop());
    cameraStreamRef.current = null;
    cameraPendingRef.current = false;
    setCameraStream(null);
    setCameraPending(false);
  };

  const onPhoto = (file: File | undefined, kind: ShotKind) => {
    if (!file) return;
    if (!SUPPORTED_PHOTO_TYPES.has(file.type)) {
      setError("Choose a JPEG, PNG, or WebP image.");
      return;
    }
    if (file.size > MAX_PHOTO_BYTES) {
      setError("This photo is over 20 MB. Use a smaller image and try again.");
      return;
    }

    const current = photosRef.current;
    const previous =
      kind === "Extra evidence" ? undefined : current.find((photo) => photo.kind === kind);
    if (current.length >= 6 && !previous) {
      setError("A verification can include up to 6 photos.");
      return;
    }
    if (previous) URL.revokeObjectURL(previous.preview);
    const next = previous ? current.filter((photo) => photo.id !== previous.id) : current;
    const updated = [
      ...next,
      {
        id: `photo-${Date.now()}-${photoIdRef.current++}`,
        kind,
        file,
        preview: URL.createObjectURL(file),
      },
    ];
    photosRef.current = updated;
    setPhotos(updated);
    if (inputRef.current) inputRef.current.value = "";
  };

  const openCamera = async (
    kind: ShotKind,
    nextFacingMode: FacingMode = facingMode,
    requireFacingMode = false,
  ) => {
    setSelectedKind(kind);
    setError(null);
    if (cameraPendingRef.current) return;
    if (!navigator.mediaDevices?.getUserMedia) {
      setError("Live camera access is unavailable here. Use Choose file instead.");
      return;
    }

    const requestId = ++cameraRequestRef.current;
    cameraStreamRef.current?.getTracks().forEach((track) => track.stop());
    cameraStreamRef.current = null;
    setCameraStream(null);
    cameraPendingRef.current = true;
    setCameraPending(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: {
          facingMode: requireFacingMode ? { exact: nextFacingMode } : { ideal: nextFacingMode },
        },
      });
      if (requestId !== cameraRequestRef.current) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }
      cameraStreamRef.current = stream;
      setFacingMode(nextFacingMode);
      setCameraStream(stream);
    } catch (cause) {
      const name = cause instanceof DOMException ? cause.name : "";
      if (requireFacingMode && (name === "OverconstrainedError" || name === "NotFoundError")) {
        try {
          const fallbackStream = await navigator.mediaDevices.getUserMedia({
            audio: false,
            video: { facingMode: { ideal: facingMode } },
          });
          if (requestId !== cameraRequestRef.current) {
            fallbackStream.getTracks().forEach((track) => track.stop());
            return;
          }
          cameraStreamRef.current = fallbackStream;
          setCameraStream(fallbackStream);
          setError(
            `${nextFacingMode === "user" ? "Front" : "Rear"} camera is unavailable. Kept the ${facingMode === "user" ? "front" : "rear"} camera active.`,
          );
          return;
        } catch {
          // Continue to the standard recovery message below.
        }
      }
      if (requestId !== cameraRequestRef.current) return;
      setError(
        name === "NotAllowedError"
          ? "Camera access was blocked. Allow it in browser settings, then try again."
          : name === "NotFoundError"
            ? "No camera was found on this device. Use Choose file instead."
            : "The camera could not start. Close other camera apps or use Choose file.",
      );
    } finally {
      if (requestId === cameraRequestRef.current) {
        cameraPendingRef.current = false;
        setCameraPending(false);
      }
    }
  };

  useEffect(() => {
    if (initialCameraStartedRef.current) return;
    initialCameraStartedRef.current = true;
    void openCamera("Nameplate", "environment");
  });

  const selectCamera = (nextFacingMode: FacingMode) => {
    if (nextFacingMode === facingMode || cameraPending) return;
    void openCamera(selectedKind, nextFacingMode, true);
  };

  const takePhoto = () => {
    const video = videoRef.current;
    if (!video?.videoWidth || !video.videoHeight) {
      setError("The camera is still starting. Wait a moment, then try again.");
      return;
    }
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext("2d")?.drawImage(video, 0, 0, canvas.width, canvas.height);
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          setError("The photo could not be captured. Try again or use Choose file.");
          return;
        }
        onPhoto(
          new File([blob], `bankai-${selectedKind.toLowerCase().replaceAll(" ", "-")}.jpg`, {
            type: "image/jpeg",
          }),
          selectedKind,
        );
      },
      "image/jpeg",
      0.92,
    );
  };

  const removePhoto = (photo: CapturedPhoto) => {
    URL.revokeObjectURL(photo.preview);
    const updated = photosRef.current.filter((item) => item.id !== photo.id);
    photosRef.current = updated;
    setPhotos(updated);
  };

  const retake = () => {
    verification.reset();
    setError(null);
    void openCamera(selectedKind, facingMode);
  };

  const resetAll = () => {
    stopCamera();
    photos.forEach((photo) => URL.revokeObjectURL(photo.preview));
    verification.reset();
    setPhotos([]);
    photosRef.current = [];
    setSelectedKind("Nameplate");
    setLocation("");
    setVoiceNote(null);
    setError(null);
    if (inputRef.current) inputRef.current.value = "";
    void openCamera("Nameplate", "environment");
  };

  const submitVerification = () => {
    stopCamera();
    verification.mutate();
  };

  if (verification.data) {
    return (
      <div className="result-stack">
        <VerdictPanel
          response={verification.data.equipment}
          onRetake={retake}
          onNewUnit={resetAll}
        />
        {verification.data.note ? <SiteNotePanel response={verification.data.note} /> : null}
      </div>
    );
  }

  if (verification.isPending) {
    return (
      <section className="processing-state" aria-live="polite">
        <div className="processing-frame" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <p>Checking field evidence</p>
        <h1>Reading the photos and voice note against project records.</h1>
        <div className="processing-steps">
          <span className="processing-steps__active">Reading evidence</span>
          <span>Matching records</span>
          <span>Running checks</span>
        </div>
      </section>
    );
  }

  const activePreview = photos.find((photo) => photo.kind === selectedKind)?.preview;
  const capturedRequiredShots = requiredShots.filter((kind) =>
    photos.some((photo) => photo.kind === kind),
  ).length;
  const hasRequiredShots = capturedRequiredShots === requiredShots.length;

  return (
    <section className="capture-workspace" aria-labelledby="capture-title">
      <div className="capture-lead">
        <p className="kicker">Equipment verification</p>
        <h1 id="capture-title">Capture evidence</h1>
        <p>Start with the nameplate. Keep the text flat, sharp, and free of glare.</p>
      </div>

      <div className="capture-grid">
        <div className="camera-stage">
          {cameraStream ? (
            <video
              ref={videoRef}
              autoPlay
              muted
              playsInline
              data-facing={facingMode}
              aria-label="Live camera preview"
            />
          ) : activePreview ? (
            <img src={activePreview} alt={`Preview of ${selectedKind.toLowerCase()}`} />
          ) : (
            <div className="camera-empty">
              <ImageSquare aria-hidden="true" weight="thin" />
              <strong>{cameraPending ? "Starting camera" : selectedKind}</strong>
              <span>
                {cameraPending
                  ? "Camera access will appear here automatically."
                  : "Fit the equipment detail inside the frame."}
              </span>
            </div>
          )}
          <i className="frame-corner frame-corner--tl" aria-hidden="true" />
          <i className="frame-corner frame-corner--tr" aria-hidden="true" />
          <i className="frame-corner frame-corner--bl" aria-hidden="true" />
          <i className="frame-corner frame-corner--br" aria-hidden="true" />
          {cameraStream ? (
            <div className="camera-facing-switch" role="group" aria-label="Choose camera">
              <button
                type="button"
                aria-pressed={facingMode === "environment"}
                disabled={cameraPending}
                onClick={() => selectCamera("environment")}
              >
                Rear
              </button>
              <button
                type="button"
                aria-pressed={facingMode === "user"}
                disabled={cameraPending}
                onClick={() => selectCamera("user")}
              >
                Front
              </button>
            </div>
          ) : (
            <button
              className="camera-file-trigger"
              type="button"
              onClick={() => inputRef.current?.click()}
            >
              <UploadSimple aria-hidden="true" weight="bold" />
              Choose file
            </button>
          )}
          {cameraStream ? (
            <button className="camera-trigger" type="button" onClick={takePhoto}>
              <Camera aria-hidden="true" weight="bold" />
              <span>Take photo</span>
            </button>
          ) : null}
          <input
            ref={inputRef}
            className="camera-file-input"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            aria-hidden="true"
            tabIndex={-1}
            onChange={(event) => onPhoto(event.target.files?.[0], selectedKind)}
          />
        </div>

        <div className="evidence-panel">
          <div className="shot-selector" role="group" aria-label="Required equipment views">
            {requiredShots.map((kind) => {
              const photo = photos.find((item) => item.kind === kind);
              return (
                <button
                  className={`shot-button ${selectedKind === kind ? "shot-button--active" : ""}`}
                  type="button"
                  key={kind}
                  onClick={() => {
                    setSelectedKind(kind);
                    if (!cameraStream && !cameraPending) void openCamera(kind);
                  }}
                >
                  <span className="shot-button__preview">
                    {photo ? (
                      <img src={photo.preview} alt="" />
                    ) : (
                      <Camera aria-hidden="true" weight="bold" />
                    )}
                  </span>
                  <span>
                    <strong>{kind}</strong>
                    <small>{photo ? "Captured" : "Required view"}</small>
                  </span>
                  {photo ? <Check aria-hidden="true" weight="bold" /> : null}
                </button>
              );
            })}
          </div>

          <div className="field-group">
            <label htmlFor="location">Equipment location</label>
            <div className="select-wrap">
              <MapPin aria-hidden="true" weight="fill" />
              <select
                id="location"
                value={location}
                onChange={(event) => setLocation(event.target.value)}
              >
                <option value="">Location not known</option>
                {locations.map((place) => (
                  <option value={place} key={place}>
                    {place}
                  </option>
                ))}
              </select>
            </div>
            <small>Use the location name shown on the drawings.</small>
          </div>

          {photos
            .filter((photo) => photo.kind === "Extra evidence")
            .map((photo, index) => (
              <div className="extra-photo" key={photo.id}>
                <img src={photo.preview} alt={`Extra evidence ${index + 1}`} />
                <span>{photo.file.name}</span>
                <button type="button" onClick={() => removePhoto(photo)} aria-label="Remove photo">
                  <Trash aria-hidden="true" />
                </button>
              </div>
            ))}

          {photos.length < 6 ? (
            <button
              className="add-evidence"
              type="button"
              onClick={() => {
                setSelectedKind("Extra evidence");
                if (!cameraStream && !cameraPending) void openCamera("Extra evidence");
              }}
            >
              <Plus aria-hidden="true" weight="bold" />
              Add supporting photo
            </button>
          ) : null}

          <VoiceCapture onChange={setVoiceNote} />

          <div className="capture-safety" role="note">
            <ShieldWarning aria-hidden="true" weight="fill" />
            <span>Before submitting, check every frame for people, names, and screens.</span>
          </div>

          {error ? (
            <p className="inline-error" role="alert">
              <Warning aria-hidden="true" weight="fill" />
              {error}
            </p>
          ) : null}
          {verification.isError ? (
            <div className="error-panel" role="alert">
              <Warning aria-hidden="true" weight="fill" />
              <div>
                <strong>Verification could not be completed.</strong>
                <span>
                  {verification.error instanceof Error
                    ? verification.error.message
                    : "Check the connection and try again."}
                </span>
              </div>
            </div>
          ) : null}

          <div className="submit-dock">
            <div>
              <strong>
                {capturedRequiredShots} of {requiredShots.length} required views
              </strong>
              <span>{hasRequiredShots ? "Ready to check" : "Capture every required view"}</span>
            </div>
            <button
              className="button button--primary"
              type="button"
              disabled={!hasRequiredShots || cameraPending || (!online && !isReplayMode)}
              onClick={submitVerification}
            >
              Verify equipment
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

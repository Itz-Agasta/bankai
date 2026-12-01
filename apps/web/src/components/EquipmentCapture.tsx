import {
  Camera,
  Check,
  ImageSquare,
  MapPin,
  Plus,
  ShieldWarning,
  Trash,
  Warning,
} from "@phosphor-icons/react";
import { useMutation } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { useNetworkStatus } from "../hooks/useNetworkStatus";
import { verifyEquipment } from "../lib/api";
import { VerdictPanel } from "./VerdictPanel";

type ShotKind = "Nameplate" | "Full unit" | "Painted tag" | "Extra evidence";

interface CapturedPhoto {
  id: string;
  kind: ShotKind;
  file: File;
  preview: string;
}

const requiredShots: ShotKind[] = ["Nameplate", "Full unit", "Painted tag"];
const locations = ["PAD-A", "PAD-B", "ROOM-E01", "ROOM-M01"];
const MAX_PHOTO_BYTES = 20 * 1024 * 1024;

export function EquipmentCapture() {
  const online = useNetworkStatus();
  const inputRef = useRef<HTMLInputElement>(null);
  const photosRef = useRef<CapturedPhoto[]>([]);
  const [photos, setPhotos] = useState<CapturedPhoto[]>([]);
  const [selectedKind, setSelectedKind] = useState<ShotKind>("Nameplate");
  const [location, setLocation] = useState("PAD-B");
  const [error, setError] = useState<string | null>(null);
  const verification = useMutation({
    mutationFn: () => verifyEquipment({ photos: photos.map((photo) => photo.file), location }),
  });

  useEffect(() => {
    photosRef.current = photos;
  }, [photos]);

  useEffect(
    () => () => photosRef.current.forEach((photo) => URL.revokeObjectURL(photo.preview)),
    [],
  );

  const openCamera = (kind: ShotKind) => {
    setSelectedKind(kind);
    setError(null);
    inputRef.current?.click();
  };

  const onPhoto = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Choose a JPEG, PNG, HEIC, or another supported image file.");
      return;
    }
    if (file.size > MAX_PHOTO_BYTES) {
      setError("This photo is over 20 MB. Use a smaller image and try again.");
      return;
    }

    setPhotos((current) => {
      if (current.length >= 6 && !current.some((photo) => photo.kind === selectedKind)) {
        setError("A verification can include up to 6 photos.");
        return current;
      }
      const previous =
        selectedKind === "Extra evidence"
          ? undefined
          : current.find((photo) => photo.kind === selectedKind);
      if (previous) URL.revokeObjectURL(previous.preview);
      const next = previous ? current.filter((photo) => photo.id !== previous.id) : current;
      return [
        ...next,
        {
          id: crypto.randomUUID(),
          kind: selectedKind,
          file,
          preview: URL.createObjectURL(file),
        },
      ];
    });
    if (inputRef.current) inputRef.current.value = "";
  };

  const removePhoto = (photo: CapturedPhoto) => {
    URL.revokeObjectURL(photo.preview);
    setPhotos((current) => current.filter((item) => item.id !== photo.id));
  };

  const retake = () => {
    verification.reset();
    setError(null);
  };

  const resetAll = () => {
    photos.forEach((photo) => URL.revokeObjectURL(photo.preview));
    verification.reset();
    setPhotos([]);
    setSelectedKind("Nameplate");
    setLocation("");
    setError(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  if (verification.data) {
    return <VerdictPanel response={verification.data} onRetake={retake} onNewUnit={resetAll} />;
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
        <h1>Reading the plate and matching project records.</h1>
        <div className="processing-steps">
          <span className="processing-steps__active">Reading photos</span>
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
          {activePreview ? (
            <img src={activePreview} alt={`Preview of ${selectedKind.toLowerCase()}`} />
          ) : (
            <div className="camera-empty">
              <ImageSquare aria-hidden="true" weight="thin" />
              <strong>{selectedKind}</strong>
              <span>Fit the equipment detail inside the frame.</span>
            </div>
          )}
          <i className="frame-corner frame-corner--tl" aria-hidden="true" />
          <i className="frame-corner frame-corner--tr" aria-hidden="true" />
          <i className="frame-corner frame-corner--bl" aria-hidden="true" />
          <i className="frame-corner frame-corner--br" aria-hidden="true" />
          <button className="camera-trigger" type="button" onClick={() => openCamera(selectedKind)}>
            <Camera aria-hidden="true" weight="bold" />
            <span>{activePreview ? "Retake photo" : "Open camera"}</span>
          </button>
          <input
            ref={inputRef}
            className="visually-hidden"
            type="file"
            accept="image/*"
            capture="environment"
            onChange={(event) => onPhoto(event.target.files?.[0])}
          />
        </div>

        <div className="evidence-panel">
          <div className="shot-selector" aria-label="Required equipment views">
            {requiredShots.map((kind) => {
              const photo = photos.find((item) => item.kind === kind);
              return (
                <button
                  className={`shot-button ${selectedKind === kind ? "shot-button--active" : ""}`}
                  type="button"
                  key={kind}
                  onClick={() => {
                    setSelectedKind(kind);
                    if (!photo) openCamera(kind);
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
              onClick={() => openCamera("Extra evidence")}
            >
              <Plus aria-hidden="true" weight="bold" />
              Add supporting photo
            </button>
          ) : null}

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
              disabled={!hasRequiredShots || !online}
              onClick={() => verification.mutate()}
            >
              Verify equipment
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

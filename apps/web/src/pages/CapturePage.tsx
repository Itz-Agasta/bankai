import { ArrowLeft, Camera, Microphone } from "@phosphor-icons/react";
import { Link, useSearch } from "@tanstack/react-router";
import { BrandMark } from "../components/BrandMark";
import { ConnectionBadge } from "../components/ConnectionBadge";
import { EquipmentCapture } from "../components/EquipmentCapture";
import { VoiceCapture } from "../components/VoiceCapture";

export type CaptureMode = "equipment" | "voice";

export function captureSearchSchema(search: Record<string, unknown>): { mode: CaptureMode } {
  return { mode: search.mode === "voice" ? "voice" : "equipment" };
}

export function CapturePage() {
  const { mode } = useSearch({ from: "/capture" });

  return (
    <main className="capture-page" id="main-content">
      <header className="capture-header">
        <Link className="back-link" to="/" aria-label="Back to home">
          <ArrowLeft aria-hidden="true" weight="bold" />
        </Link>
        <BrandMark />
        <ConnectionBadge />
      </header>

      <nav className="mode-switch" aria-label="Capture mode">
        <Link
          to="/capture"
          search={{ mode: "equipment" }}
          className={mode === "equipment" ? "mode-switch__active" : ""}
        >
          <Camera aria-hidden="true" weight="bold" />
          Equipment
        </Link>
        <Link
          to="/capture"
          search={{ mode: "voice" }}
          className={mode === "voice" ? "mode-switch__active" : ""}
        >
          <Microphone aria-hidden="true" weight="bold" />
          Voice note
        </Link>
      </nav>

      {mode === "equipment" ? <EquipmentCapture /> : <VoiceCapture />}
    </main>
  );
}

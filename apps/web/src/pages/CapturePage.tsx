import { ArrowLeft } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { BrandMark } from "../components/BrandMark";
import { ConnectionBadge } from "../components/ConnectionBadge";
import { EquipmentCapture } from "../components/EquipmentCapture";

export type CaptureMode = "equipment" | "voice";

export function captureSearchSchema(search: Record<string, unknown>): { mode: CaptureMode } {
  return { mode: search.mode === "voice" ? "voice" : "equipment" };
}

export function CapturePage() {
  return (
    <main className="capture-page" id="main-content">
      <header className="capture-header">
        <Link className="back-link" to="/" aria-label="Back to home">
          <ArrowLeft aria-hidden="true" weight="bold" />
        </Link>
        <BrandMark />
        <ConnectionBadge />
      </header>

      <EquipmentCapture />
    </main>
  );
}

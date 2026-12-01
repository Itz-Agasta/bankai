import { ArrowLeft } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { BrandMark } from "../components/BrandMark";
import { ConnectionBadge } from "../components/ConnectionBadge";
import { EquipmentCapture } from "../components/EquipmentCapture";

export function CapturePage() {
  return (
    <main className="capture-page" id="main-content">
      <header className="capture-header">
        <Link className="back-link" to="/app" aria-label="Back to field app">
          <ArrowLeft aria-hidden="true" weight="bold" />
        </Link>
        <BrandMark />
        <ConnectionBadge />
      </header>

      <EquipmentCapture />
    </main>
  );
}

import { ArrowRight, Camera, Microphone, ShieldCheck, Warning } from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { BrandMark } from "../components/BrandMark";
import { ConnectionBadge } from "../components/ConnectionBadge";

export function HomePage() {
  return (
    <main className="home-page" id="main-content">
      <header className="home-header">
        <BrandMark />
        <ConnectionBadge />
      </header>

      <div className="home-layout">
        <section className="home-intro" aria-labelledby="home-title">
          <div className="project-control">
            <label htmlFor="project">Active project</label>
            <select id="project" defaultValue="alpha">
              <option value="alpha">Project Alpha</option>
            </select>
          </div>

          <div className="home-heading">
            <span className="home-heading__index" aria-hidden="true">
              B
            </span>
            <div>
              <p className="kicker">Field verification</p>
              <h1 id="home-title">Capture what is actually on site.</h1>
              <p>
                Photograph equipment or record a site note. Bankai checks the evidence against the
                project records.
              </p>
            </div>
          </div>

          <div className="trust-line">
            <ShieldCheck aria-hidden="true" weight="fill" />
            <span>AI reads the evidence. Rules decide. You approve changes.</span>
          </div>
        </section>

        <section className="work-actions" aria-label="Start field work">
          <Link
            className="action-button action-button--primary"
            to="/capture"
            search={{ mode: "equipment" }}
          >
            <span className="action-button__icon">
              <Camera aria-hidden="true" weight="bold" />
            </span>
            <span className="action-button__copy">
              <strong>Scan equipment</strong>
              <small>Nameplate, full unit, painted tag</small>
            </span>
            <ArrowRight aria-hidden="true" weight="bold" />
          </Link>

          <Link
            className="action-button action-button--secondary"
            to="/capture"
            search={{ mode: "voice" }}
          >
            <span className="action-button__icon">
              <Microphone aria-hidden="true" weight="bold" />
            </span>
            <span className="action-button__copy">
              <strong>Record voice note</strong>
              <small>Capture an issue, decision, or status</small>
            </span>
            <ArrowRight aria-hidden="true" weight="bold" />
          </Link>

          <div className="privacy-notice" role="note">
            <Warning aria-hidden="true" weight="fill" />
            <div>
              <strong>No people in photos or audio.</strong>
              <span>Check the frame for faces, names, and identifying screens.</span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

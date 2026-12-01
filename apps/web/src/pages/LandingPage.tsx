import {
  ArrowRight,
  Camera,
  CheckCircle,
  FileText,
  LinkSimple,
  Microphone,
  ShieldCheck,
} from "@phosphor-icons/react";
import { Link } from "@tanstack/react-router";
import { BrandMark } from "../components/BrandMark";

const gaps = [
  "A unit installed in the wrong room",
  "A crew using a superseded drawing",
  "A shipment missing critical components",
  "A site decision that never reaches the record",
];

const workflow = [
  {
    icon: Camera,
    title: "Capture the equipment",
    body: "Photograph the nameplate, asset tag, and installation context from the field app.",
  },
  {
    icon: LinkSimple,
    title: "Link the project record",
    body: "Bankai matches the evidence to purchase orders, submittals, drawings, and schedule activities.",
  },
  {
    icon: ShieldCheck,
    title: "Check with deterministic rules",
    body: "Pure rules test identity, specification, location, revision, completeness, and schedule impact.",
  },
  {
    icon: CheckCircle,
    title: "Review the cited verdict",
    body: "Every claim carries evidence. Uncertain cases stop at needs a human instead of guessing.",
  },
];

export function LandingPage() {
  return (
    <main className="landing-page" id="main-content">
      <nav className="landing-nav" aria-label="Primary navigation">
        <a className="landing-brand" href="#top" aria-label="Bankai home">
          <BrandMark />
        </a>
        <div className="landing-nav__links">
          <a href="#method">Method</a>
          <a href="#capabilities">Capabilities</a>
          <a href="#principles">Principles</a>
        </div>
        <Link className="landing-nav__cta" to="/app">
          Open field app
          <ArrowRight aria-hidden="true" weight="bold" />
        </Link>
      </nav>

      <section className="landing-hero" id="top" aria-labelledby="landing-title">
        <div className="landing-hero__copy">
          <p className="landing-eyebrow">Equipment verification for the field</p>
          <h1 id="landing-title">Know what arrived. Prove what belongs.</h1>
          <p className="landing-hero__lede">
            Bankai matches on-site photos and voice notes to project records, then returns a cited
            verdict.
          </p>
          <div className="landing-hero__actions">
            <Link className="landing-button landing-button--primary" to="/app">
              Open field app
              <ArrowRight aria-hidden="true" weight="bold" />
            </Link>
            <a className="landing-button landing-button--secondary" href="#method">
              See the method
            </a>
          </div>
        </div>

        <figure className="landing-hero__visual">
          <img
            src="/images/bankai-equipment-hero.webp"
            alt="Industrial data center switchgear ready for equipment verification"
            width="1800"
            height="1200"
            fetchPriority="high"
          />
          <figcaption>
            <span>Field evidence</span>
            <strong>Linked to the record before a verdict is returned</strong>
          </figcaption>
        </figure>
      </section>

      <section className="landing-gap" aria-labelledby="gap-title">
        <div className="landing-gap__intro">
          <p>After site arrival</p>
          <h2 id="gap-title">The project record loses sight of the equipment.</h2>
        </div>
        <div className="landing-gap__list">
          {gaps.map((gap) => (
            <div key={gap}>
              <p>{gap}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="landing-method" id="method" aria-labelledby="method-title">
        <div className="landing-section-heading">
          <h2 id="method-title">From field evidence to a defensible answer.</h2>
          <p>
            Models read the evidence. Bankai links the records. Tested rules decide what the field
            team should do next.
          </p>
        </div>
        <div className="landing-method__steps">
          {workflow.map(({ icon: Icon, title, body }) => (
            <article key={title}>
              <Icon aria-hidden="true" weight="duotone" />
              <div>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        className="landing-capabilities"
        id="capabilities"
        aria-labelledby="capabilities-title"
      >
        <header>
          <h2 id="capabilities-title">One field capture. The full project context.</h2>
        </header>
        <div className="landing-capabilities__grid">
          <article className="landing-capability landing-capability--photo">
            <img
              src="/images/bankai-equipment-hero.webp"
              alt="Electrical switchgear with an equipment nameplate in a data center equipment room"
              width="900"
              height="600"
              loading="lazy"
            />
            <div>
              <Camera aria-hidden="true" weight="fill" />
              <h3>Photo verification</h3>
              <p>Check identity, specification, location, revision, and installation readiness.</p>
            </div>
          </article>

          <article className="landing-capability landing-capability--voice">
            <Microphone aria-hidden="true" weight="fill" />
            <h3>Voice site notes</h3>
            <p>Turn spoken issues, decisions, delays, and action items into grounded claims.</p>
            <div className="landing-wave" aria-hidden="true">
              {Array.from({ length: 18 }, (_, index) => (
                <span key={index} />
              ))}
            </div>
          </article>

          <article className="landing-capability landing-capability--records">
            <FileText aria-hidden="true" weight="duotone" />
            <h3>Project records, connected</h3>
            <p>Purchase orders, submittals, drawings, schedules, and deliveries in one check.</p>
            <div className="landing-records" aria-hidden="true">
              <span>PO</span>
              <span>SUB</span>
              <span>DWG</span>
              <span>SCH</span>
            </div>
          </article>

          <article className="landing-capability landing-capability--delivery">
            <CheckCircle aria-hidden="true" weight="fill" />
            <h3>Delivery completeness</h3>
            <p>Compare photographed components and ticket lines with the purchase order.</p>
          </article>

          <article className="landing-capability landing-capability--human">
            <ShieldCheck aria-hidden="true" weight="duotone" />
            <h3>Human control stays intact</h3>
            <p>Bankai proposes updates. A person approves every write to the project record.</p>
          </article>
        </div>
      </section>

      <section className="landing-principles" id="principles" aria-labelledby="principles-title">
        <div>
          <h2 id="principles-title">Confidence has a boundary.</h2>
          <p>
            Bankai does not turn uncertainty into an answer. If the evidence cannot settle the
            check, it requests a retake or routes the decision to a person.
          </p>
        </div>
        <dl>
          <div>
            <dt>Citation or drop</dt>
            <dd>Unsupported values never reach the verdict.</dd>
          </div>
          <div>
            <dt>Read-only by default</dt>
            <dd>Every proposed record change waits for approval.</dd>
          </div>
          <div>
            <dt>Privacy built in</dt>
            <dd>No GPS, real names, faces, or identifying screens.</dd>
          </div>
        </dl>
      </section>

      <section className="landing-final" aria-labelledby="final-title">
        <div>
          <h2 id="final-title">Take the project record back to the equipment.</h2>
          <p>Capture the evidence from a phone and see what Bankai can verify.</p>
        </div>
        <Link className="landing-button landing-button--primary" to="/app">
          Open field app
          <ArrowRight aria-hidden="true" weight="bold" />
        </Link>
      </section>

      <footer className="landing-footer">
        <BrandMark />
        <p>Built for evidence-led data center field verification.</p>
      </footer>
    </main>
  );
}

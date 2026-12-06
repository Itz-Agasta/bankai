import {
  ArrowDown,
  ArrowRight,
  Braces,
  Camera,
  Check,
  ClipboardCheck,
  FileSearch,
  GitBranch,
  MapPin,
  PackageCheck,
  ShieldCheck,
  TriangleAlert,
} from "lucide-react";
import { Action, SectionHeading } from "@/components/site";
import { CodePanel } from "@/components/workflow";
import { docsUrl, n8nDocs, verifyCommand } from "@/content";

const features = [
  {
    icon: Camera,
    name: "Read the nameplate",
    file: "verify.sh",
    code: verifyCommand,
    description:
      "Two model families read the plate. Bankai checks the equipment tag and ratings before linking the photo to a unit.",
  },
  {
    icon: FileSearch,
    name: "Check the project record",
    file: "Project Alpha / GEN-1",
    code: "equipment_schedule.csv\n  GEN-1 → PAD-B\ndrawings.csv\n  E-201 rev C → current\n  E-201 rev B → superseded",
    description:
      "Follow the match through the purchase order, approved submittal and current drawing. The drawing revision explains why the pad changed.",
  },
  {
    icon: Braces,
    name: "Return a cited verdict",
    file: "Verdict excerpt",
    code: `{
  "status": "flagged",
  "install_readiness": {
    "status": "blocked",
    "blockers": [
      "location", "revision"
    ]
  }
}`,
    description:
      "Give the reviewer the rule failures and their evidence. A person can review and approve proposed record updates.",
  },
] as const;

const steps = [
  {
    icon: Camera,
    name: "Capture",
    endpoint: "POST /api/verify",
    description:
      "Send the nameplate photo and observed pad from a phone, an API client or an n8n HTTP Request node.",
  },
  {
    icon: GitBranch,
    name: "Branch on the verdict",
    endpoint: "verdict.status",
    description:
      "Route flagged equipment and uncertain reads to a reviewer. Open the cited drawing, purchase order or field evidence to see what drove the result.",
  },
  {
    icon: ClipboardCheck,
    name: "Review",
    endpoint: "POST /api/updates/:id/approve",
    description:
      "For a proposed record change, a person approves or rejects it. Bankai logs the decision. Amber can use the same workflow over MCP, where approval is handled by apply_update.",
  },
] as const;

export function Features() {
  return (
    <section className="section-space page-width" id="features-overview" tabIndex={-1}>
      <SectionHeading label="FEATURES" className="max-w-[570px]">
        Follow the evidence. <span>From plate to project record.</span>
      </SectionHeading>
      <div className="grid gap-4 min-[810px]:grid-cols-2 min-[1200px]:grid-cols-3 min-[1200px]:gap-8">
        {features.map(({ icon: Icon, name, file, code, description }) => (
          <article
            key={name}
            data-reveal=""
            className="offset-frame flex min-w-0 flex-col gap-5 border border-border p-5"
          >
            <div className="flex items-center gap-3">
              <Icon aria-hidden="true" className="size-5 shrink-0 text-primary" />
              <h3>{name}</h3>
            </div>
            <CodePanel file={file} code={code} className="flex-1" />
            <p className="text-sm text-muted-foreground">{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function HowItWorks() {
  return (
    <section className="section-space page-width" id="how-it-works" tabIndex={-1}>
      <SectionHeading label="HOW IT WORKS" className="max-w-[610px]">
        Send the evidence. <span>Route the decision.</span>
      </SectionHeading>
      <div data-reveal="" className="overflow-hidden border border-border bg-panel">
        <div className="border-b border-border px-5 py-3 font-mono text-xs text-muted-foreground">
          Example n8n workflow using Bankai’s HTTP API
        </div>
        <ol className="grid gap-px bg-border min-[810px]:grid-cols-3">
          {steps.map(({ icon: Icon, name, endpoint, description }, index) => (
            <li key={name} className="relative min-w-0 bg-panel p-5 sm:p-6">
              <div className="mb-5 flex items-center gap-3">
                <Icon aria-hidden="true" className="size-5 shrink-0 text-primary" />
                <h3>{name}</h3>
              </div>
              <code className="break-words text-xs text-primary">{endpoint}</code>
              <p className="mt-3 text-sm text-muted-foreground">{description}</p>
              {index < steps.length - 1 && (
                <>
                  <ArrowDown
                    aria-hidden="true"
                    className="mt-4 size-4 text-primary min-[810px]:hidden"
                  />
                  <ArrowRight
                    aria-hidden="true"
                    className="absolute top-6 right-4 hidden size-4 text-primary min-[810px]:block"
                  />
                </>
              )}
            </li>
          ))}
        </ol>
      </div>
      <div data-reveal="" className="mt-5 flex flex-wrap items-center gap-2">
        <Action href={docsUrl} arrow>
          Read the API docs
        </Action>
        <Action href={n8nDocs} quiet>
          n8n HTTP Request docs
        </Action>
      </div>
    </section>
  );
}

const benefits = [
  {
    icon: MapPin,
    title: "Catch the wrong location",
    description:
      "Check the placement against the current drawing before the crew installs the unit.",
    layout: "min-[810px]:col-span-6 min-[1200px]:col-span-7",
    preview: (
      <div className="benefit-preview">
        <div className="benefit-preview-bar">
          <span>GEN-1</span>
          <strong className="benefit-warning">
            <TriangleAlert /> Location mismatch
          </strong>
        </div>
        <dl className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 p-3 sm:gap-4 sm:p-4">
          <div className="benefit-record">
            <dt>On site</dt>
            <dd className="text-amber-300">PAD-A</dd>
          </div>
          <div className="text-muted-foreground" aria-hidden="true">
            →
          </div>
          <div className="benefit-record">
            <dt>Drawing</dt>
            <dd>PAD-B</dd>
          </div>
        </dl>
        <div className="benefit-preview-foot">Source / E-201 rev C</div>
      </div>
    ),
  },
  {
    icon: PackageCheck,
    title: "Spot a partial shipment",
    description: "See which ordered components still need to reach the site.",
    layout: "min-[810px]:col-span-6 min-[1200px]:col-span-5",
    preview: (
      <div className="benefit-preview">
        <div className="benefit-preview-bar">
          <span>UPS-3</span>
          <span>PO-1002#L2</span>
        </div>
        <ul className="divide-y divide-border">
          <li className="benefit-preview-row">
            <span>UPS unit</span>
            <strong className="benefit-ok">
              <Check /> Observed
            </strong>
          </li>
          <li className="benefit-preview-row">
            <span>Battery cabinet</span>
            <strong className="benefit-warning">
              <TriangleAlert /> Missing
            </strong>
          </li>
        </ul>
      </div>
    ),
  },
  {
    icon: FileSearch,
    title: "Open the evidence",
    description: "See which drawing, order or piece of field evidence supports a result.",
    layout: "min-[810px]:col-span-6 min-[1200px]:col-span-4",
    preview: (
      <div className="benefit-preview">
        <ul className="divide-y divide-border">
          <li className="benefit-preview-row">
            <span>Drawing</span>
            <span className="text-foreground">E-201 rev C</span>
          </li>
          <li className="benefit-preview-row">
            <span>Purchase order</span>
            <span className="text-foreground">PO-1001</span>
          </li>
          <li className="benefit-preview-row">
            <span>Field evidence</span>
            <span className="text-foreground">Nameplate</span>
          </li>
        </ul>
      </div>
    ),
  },
  {
    icon: Camera,
    title: "Know what to retake",
    description: "Give the crew a specific photo to take when the evidence is unreadable.",
    layout: "min-[810px]:col-span-6 min-[1200px]:col-span-4",
    preview: (
      <div className="benefit-preview">
        <div className="benefit-preview-bar">
          <strong className="benefit-warning">
            <Camera /> Photo needed
          </strong>
        </div>
        <p className="p-3 text-foreground sm:px-4">
          Retake the rating plate straight on, with the full plate in frame.
        </p>
      </div>
    ),
  },
  {
    icon: GitBranch,
    title: "Show downstream impact",
    description: "Use schedule dependencies to see which milestones could move when a task slips.",
    layout: "min-[810px]:col-span-6 min-[1200px]:col-span-4",
    preview: (
      <div className="benefit-preview">
        <div className="benefit-preview-bar">Install sequence</div>
        <ol className="benefit-steps">
          <li className="text-amber-300">Set unit</li>
          <li>Connect</li>
          <li>Energize</li>
        </ol>
      </div>
    ),
  },
  {
    icon: ShieldCheck,
    title: "Keep a person in control",
    description:
      "A reviewer approves a proposed update before Bankai writes it and records the decision.",
    layout:
      "min-[810px]:col-span-6 min-[1200px]:col-span-12 min-[1200px]:grid min-[1200px]:grid-cols-2 min-[1200px]:items-center min-[1200px]:gap-8",
    preview: (
      <div className="benefit-preview">
        <div className="benefit-preview-bar">Record update / UPS-3</div>
        <ol className="benefit-steps">
          <li>Proposed</li>
          <li className="text-primary">SUPT-01 approves</li>
          <li>Audit log</li>
        </ol>
      </div>
    ),
  },
] as const;

export function Benefits() {
  return (
    <section className="section-space page-width" id="benefits">
      <SectionHeading label="BENEFITS" className="max-w-[590px]">
        Find the issue <span>before it becomes rework.</span>
      </SectionHeading>
      <p className="mb-6 max-w-[56ch] text-sm leading-relaxed text-muted-foreground sm:mb-8 sm:text-base">
        Kaya Atlas tracks equipment from design to delivery. At the pad, Bankai checks what arrived
        and shows the crew what needs attention.
      </p>
      <div className="grid gap-3 min-[810px]:grid-cols-12">
        {benefits.map(({ icon: Icon, title, description, layout, preview }) => (
          <article key={title} data-reveal="benefit" className={`benefit-tile min-w-0 ${layout}`}>
            <div>
              <Icon aria-hidden="true" className="mb-4 size-5 text-primary" />
              <h3 className="mb-2">{title}</h3>
              <p className="max-w-[46ch] text-sm text-muted-foreground">{description}</p>
            </div>
            {preview}
          </article>
        ))}
      </div>
    </section>
  );
}

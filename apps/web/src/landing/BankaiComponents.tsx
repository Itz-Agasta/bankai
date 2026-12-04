import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { GlassBadge } from "./GlassBadge";

const checks = [
  {
    step: "01 / Capture",
    title: "Photograph what is actually on site.",
    body: "The field engineer captures the whole unit, its nameplate and the painted equipment tag.",
    image: "/bankai/ups-room.jpg",
    note: "UPS-3 · whole equipment view",
  },
  {
    step: "02 / Ground",
    title: "Link every readable field to the record.",
    body: "Bankai extracts the model and serial, then resolves the matching PO line, approved submittal and drawing revision.",
    image: "/bankai/crah-nameplate.jpg",
    note: "CRAH-1 · model PX040DA1",
  },
  {
    step: "03 / Decide",
    title: "Return a cited verdict—or stop.",
    body: "Pure rules compare the evidence. Glare or missing fields trigger a retake or human review instead of a guess.",
    image: "/bankai/generator-nameplate.jpg",
    note: "GEN-3 · retake requested",
  },
];

function BankaiStory() {
  const reduceMotion = useReducedMotion();
  return (
    <div className="grid w-full scroll-mt-24 gap-[22px]" id="how-it-works">
      {checks.map((check, index) => (
        <Card
          key={check.step}
          className="group grid overflow-hidden rounded-3xl border-border py-0 shadow-none min-[621px]:min-h-[560px] min-[901px]:grid-cols-[minmax(280px,0.82fr)_minmax(0,1.18fr)] gap-0"
        >
          <CardContent className="flex flex-col justify-center p-[clamp(32px,5vw,72px)] max-[620px]:px-6 max-[620px]:py-[30px]">
            <p className={kickerClass}>{check.step}</p>
            <h3 className={headingClass}>{check.title}</h3>
            <p className={descriptionClass}>{check.body}</p>
            <div
              className="mt-9 h-1 overflow-hidden rounded-full bg-landing-muted"
              aria-hidden="true"
            >
              <motion.span
                className="block h-full origin-left bg-ring"
                style={{ width: `${((index + 1) / checks.length) * 100}%` }}
                initial={reduceMotion ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={
                  reduceMotion ? { duration: 0 } : { duration: 1, ease: [0.16, 1, 0.3, 1] }
                }
              />
            </div>
          </CardContent>
          <figure className="relative min-h-[420px] overflow-hidden bg-landing-muted max-[900px]:min-h-[360px] max-[620px]:min-h-[300px]">
            <img
              className="absolute inset-0 size-full object-cover motion-safe:transition-transform motion-safe:duration-800 motion-safe:group-hover:scale-[1.025]"
              src={check.image}
              alt={check.note}
            />
            <figcaption className="absolute right-5 bottom-5 max-w-[calc(100%-2.5rem)]">
              <GlassBadge
                text={check.note}
                compact
                leading={
                  <span
                    aria-hidden="true"
                    className="size-2 rounded-full bg-ring ring-[3px] ring-ring/15"
                  />
                }
              />
            </figcaption>
          </figure>
        </Card>
      ))}
    </div>
  );
}

const kickerClass = "text-[13px] font-semibold tracking-[0.04em] text-success uppercase";
const headingClass =
  "mt-5 text-[clamp(32px,4vw,52px)] leading-[1.04] tracking-[-0.035em] text-balance";
const descriptionClass = "mt-[18px] text-[17px] leading-[1.55] text-muted-foreground";

function ProjectAlphaReceipt() {
  return (
    <Card className="w-full gap-0 rounded-3xl border-border p-[clamp(24px,4vw,48px)] shadow-none">
      <CardHeader className="flex items-center justify-between gap-5 px-0 pb-[22px] text-xs tracking-[0.08em] text-muted-foreground">
        <span>PROJECT ALPHA / GEN-3</span>
        <GlassBadge text="CONFIRMED" tone="success" compact />
      </CardHeader>
      <Separator />
      <CardContent className="grid items-center gap-9 px-0 py-[38px] min-[901px]:grid-cols-[minmax(220px,0.8fr)_minmax(0,1.2fr)]">
        <img
          className="aspect-4/3 w-full rounded-2xl object-cover"
          src="/bankai/generator-nameplate.jpg"
          alt="Generator nameplate captured for Project Alpha"
        />
        <div>
          <p className={kickerClass}>Equipment verification</p>
          <h3 className={headingClass}>Model 3512B matches the approved record.</h3>
          <p className={descriptionClass}>
            Identity and electrical fields agree. The serial is partially obscured, so Bankai keeps
            the verdict scoped to the readable checks.
          </p>
        </div>
      </CardContent>
      <Separator />
      <dl className="grid min-[621px]:grid-cols-3 [&_div]:pt-5 [&_div]:pr-[18px] [&_dt]:text-xs [&_dt]:text-muted-foreground [&_dd]:mt-[7px] [&_dd]:text-[15px] [&_dd]:font-semibold">
        <div>
          <dt>Purchase order</dt>
          <dd>PO-1042 · line 3</dd>
        </div>
        <div>
          <dt>Submittal</dt>
          <dd>GEN-001 · rev 2</dd>
        </div>
        <div>
          <dt>Drawing</dt>
          <dd>E-401 · current</dd>
        </div>
      </dl>
    </Card>
  );
}

function ChallengePanel() {
  return (
    <div className="grid w-full gap-4 min-[901px]:grid-cols-3">
      {challengeCards.map(({ label, title, description, href, action, featured }) => (
        <Card
          key={title}
          className={`min-h-[300px] rounded-3xl border-0 p-[30px] shadow-none min-[901px]:min-h-[410px] ${featured ? "bg-accent text-accent-foreground" : ""}`}
        >
          <CardHeader className="block px-0">
            <p className={kickerClass}>{label}</p>
            <h3 className="mt-5 text-[clamp(30px,3vw,44px)] leading-[1.04] tracking-[-0.035em] text-balance">
              {title}
            </h3>
            <CardDescription
              className={
                featured ? `${descriptionClass} text-accent-foreground/85!` : descriptionClass
              }
            >
              {description}
            </CardDescription>
          </CardHeader>
          <CardFooter className="mt-auto px-0">
            <Button
              asChild
              variant={featured ? "default" : "outline"}
              className="h-12 w-full justify-between rounded-xl bg-card px-4 data-[variant=default]:bg-primary data-[variant=default]:hover:bg-primary/90"
            >
              <a href={href}>
                {action} <span aria-hidden="true">→</span>
              </a>
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}

const challengeCards = [
  {
    label: "Try the flow",
    title: "Field app",
    description: "Capture an equipment photo, record a site note or review open checks.",
    href: "/capture",
    action: "Open Bankai",
  },
  {
    label: "Evaluation truth",
    title: "Project Alpha",
    description:
      "A synthetic 12 MW data-center project with purchase orders, submittals, drawings, schedule and field evidence.",
    href: "#proof",
    action: "Inspect the receipts",
    featured: true,
  },
  {
    label: "For Kaya",
    title: "Five MCP tools",
    description:
      "Verify equipment, check deliveries, process notes, apply approved updates and explain any run.",
    href: "#faq",
    action: "Read the FAQ",
  },
];

export function customBankaiNode(nodeId?: string) {
  if (nodeId === "hSrrJqoxO") return <BankaiStory />;
  if (nodeId === "TDRQ1s6cg") return <ProjectAlphaReceipt />;
  if (nodeId === "xKsbk5_TU") return <ChallengePanel />;
  return null;
}

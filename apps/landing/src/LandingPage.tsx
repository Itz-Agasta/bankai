import { Link } from "@tanstack/react-router";
import { Camera, Check, Mic, PackageCheck } from "lucide-react";
import { Fragment, useRef, useState } from "react";
import { ChannelFlow } from "@/components/channel-flow";
import { ClaudeSession } from "@/components/claude-session";
import { Benefits, Features, HowItWorks } from "@/components/feature-sections";
import { HeroBackground } from "@/components/hero-background";
import { Action, actionButtonClass, SectionHeading } from "@/components/site";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { UseCaseTimer } from "@/components/use-case-timer";
import { CodePanel, HeroWorkflow, WorkflowLink } from "@/components/workflow";
import { appUrl, benchmarkUrl, docsUrl, faqs, repository, results, useCases } from "@/content";
import { useDemoReveals } from "@/lib/demo-reveals";
import { useInView, useReducedMotion, useScrollReveals } from "@/lib/motion";
import { cn } from "@/lib/utils";

const heroWords = "The eyes for Kaya AI".split(" ");

function Hero({
  terminalReady,
  evidenceReady,
}: {
  terminalReady: boolean;
  evidenceReady: boolean;
}) {
  return (
    <section id="hero" className="relative isolate overflow-clip">
      <HeroBackground />
      <div className="page-width pt-40 pb-[clamp(7rem,12vw,10rem)]">
        <h1 className="hero-title max-w-[780px]">
          {heroWords.map((word, index) => (
            <Fragment key={word}>
              <span className="hero-word" style={{ animationDelay: `${200 + index * 50}ms` }}>
                {word}
              </span>
              {index < heroWords.length - 1 ? " " : ""}
            </Fragment>
          ))}
        </h1>
        <p className="hero-description mt-4 max-w-[595px] text-base leading-snug text-[#c4ccc7]">
          Built for Kaya Atlas’s equipment workflow. Check field photos and site notes against
          project records before equipment goes in.
        </p>
        <div className="hero-action mt-8 flex flex-wrap items-center gap-5">
          <Action href={appUrl} arrow>
            Open Bankai app
          </Action>
          <WorkflowLink />
        </div>
        <ClaudeSession ready={terminalReady} />
        <HeroWorkflow ready={evidenceReady} />
      </div>
    </section>
  );
}

const sources = [
  "Purchase orders",
  "Approved submittals",
  "Drawing revisions",
  "Equipment schedule",
  "Deliveries",
  "Project schedule",
];

function SocialProof() {
  return (
    <section id="social-proof" className="section-space page-width text-center">
      <p data-reveal="heading" className="mb-5 text-muted-foreground">
        Built for Kaya AI Grand Challenge, Edition 2
      </p>
      <ul
        data-reveal="logos"
        className="brand-grid mx-auto grid max-w-[640px] grid-cols-2 gap-[10px] min-[810px]:grid-cols-3"
      >
        {sources.map((source) => (
          <li
            key={source}
            className="grid min-h-14 place-items-center border border-border p-3 font-mono text-xs"
          >
            {source}
          </li>
        ))}
      </ul>
    </section>
  );
}

const useCaseIcons = { install: Camera, delivery: PackageCheck, notes: Mic };

function UseCases() {
  const [active, setActive] = useState<string>(useCases[0].id);
  const controls = useRef<HTMLDivElement>(null);
  const controlsVisible = useInView(controls, "0px 0px -96px");
  const reducedMotion = useReducedMotion();

  function advance() {
    setActive((current) => {
      const index = useCases.findIndex(({ id }) => id === current);
      return useCases[(index + 1) % useCases.length].id;
    });
  }

  return (
    <section className="section-space page-width" id="use-cases" tabIndex={-1}>
      <SectionHeading label="USE CASES" className="max-w-[540px]">
        One site walk. <span>Three ways to catch a problem.</span>
      </SectionHeading>
      <Tabs value={active} onValueChange={setActive} data-reveal="" className="gap-3">
        <div ref={controls} className="w-full sm:w-fit">
          <TabsList
            variant="line"
            aria-label="Bankai use cases"
            className="use-case-tabs w-full max-w-full justify-start gap-0 p-0"
          >
            {useCases.map(({ id, label }) => {
              const Icon = useCaseIcons[id];
              return (
                <TabsTrigger
                  key={id}
                  value={id}
                  className="use-case-tab min-w-0 rounded-none px-1 font-mono text-xs font-normal after:hidden data-[state=active]:text-primary sm:px-5 sm:text-base"
                >
                  <Icon aria-hidden="true" className="max-sm:hidden" />
                  {label}
                </TabsTrigger>
              );
            })}
          </TabsList>
          <UseCaseTimer
            slide={active}
            inView={controlsVisible}
            reducedMotion={reducedMotion}
            onAdvance={advance}
          />
        </div>
        {useCases.map(({ id, title, description, points, file, code, result, href, action }) => (
          <TabsContent
            key={id}
            value={id}
            className="use-case-panel grid min-w-0 items-stretch gap-4 min-[810px]:grid-cols-2 min-[1200px]:gap-8"
          >
            <article className="offset-frame flex min-w-0 flex-col items-start gap-5 border border-border p-5 sm:p-7">
              <div>
                <h3>{title}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{description}</p>
              </div>
              <ul className="space-y-2.5 text-sm">
                {points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
                    {point}
                  </li>
                ))}
              </ul>
              <Action href={href} className="mt-auto h-8 px-2">
                {action}
              </Action>
            </article>
            <CodePanel file={file} code={code} result={result} />
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
}

function EvaluationResults() {
  return (
    <section className="section-space overflow-clip" id="evaluation-results" tabIndex={-1}>
      <div className="page-width">
        <SectionHeading label="EVALUATION RESULTS" className="max-w-[650px]">
          What Project Alpha <span>put to the test.</span>
        </SectionHeading>
        <Carousel
          aria-label="Bankai evaluation results"
          opts={{
            align: "start",
            breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
          }}
          data-reveal="fade"
          className="evaluation-results-carousel"
        >
          <CarouselContent className="touch-pan-y">
            {results.map(([value, title, description]) => (
              <CarouselItem key={title} className="min-[810px]:basis-1/2 min-[1200px]:basis-1/3">
                <article className="flex min-h-[258px] select-none flex-col border border-border p-6">
                  <p className="font-mono text-4xl text-primary">{value}</p>
                  <h3 className="mt-6 text-xl">{title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground">{description}</p>
                </article>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-3 size-8 border-0 bg-foreground text-background hover:bg-primary hover:text-background" />
          <CarouselNext className="right-3 size-8 border-0 bg-foreground text-background hover:bg-primary hover:text-background" />
        </Carousel>
        <Action href={benchmarkUrl} quiet arrow className="mt-5">
          Read the eval report
        </Action>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section className="section-space page-width" id="pricing" tabIndex={-1}>
      <SectionHeading label="PRICING" className="max-w-[620px]">
        Explore the demo. <span>Build with the API.</span>
      </SectionHeading>
      <div data-reveal="" className="grid gap-4 min-[810px]:grid-cols-2">
        <article className="flex flex-col items-start gap-4 border border-border p-6">
          <h3>Project Alpha demo</h3>
          <p className="text-sm text-muted-foreground">
            Try a sample equipment photo or site note and inspect the result.
          </p>
          <Action arrow>Open the demo</Action>
        </article>
        <article className="flex flex-col items-start gap-4 border border-border p-6">
          <h3>Run Bankai locally</h3>
          <p className="text-sm text-muted-foreground">
            Pricing hasn’t been announced. The repository has the CLI, project templates and
            instructions for running the server.
          </p>
          <Action href={repository} quiet arrow>
            View the repository
          </Action>
        </article>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section
      className="section-space page-width grid gap-x-10 min-[810px]:grid-cols-[1fr_2fr] min-[1200px]:grid-cols-2"
      id="faq"
    >
      <SectionHeading label="FAQ" className="max-w-[520px]">
        Before your <span>first field check.</span>
      </SectionHeading>
      <Accordion type="multiple" className="grid content-start gap-3">
        {faqs.map(([question, answer]) => (
          <AccordionItem
            key={question}
            data-reveal="faq"
            value={question}
            className="border border-border last:border-b"
          >
            <AccordionTrigger className="faq-trigger rounded-none px-4 text-base font-normal hover:bg-panel hover:no-underline">
              {question}
            </AccordionTrigger>
            <AccordionContent className="px-4 text-muted-foreground">{answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="page-width pb-20 text-center">
      <h2 data-reveal="heading" className="section-title mx-auto max-w-[540px]">
        Run your first field check.
      </h2>
      <p data-reveal="heading" className="mt-4 text-muted-foreground">
        Start with a Project Alpha sample and follow the verdict back to the drawing.
      </p>
      <div data-reveal="heading" className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Action arrow>Try a sample photo</Action>
        <Action href={docsUrl} quiet>
          Read the API docs
        </Action>
      </div>
    </section>
  );
}

export function LandingPage() {
  const main = useRef<HTMLElement>(null);
  const revealed = useDemoReveals(main);
  useScrollReveals(main);
  return (
    <main ref={main}>
      <Hero terminalReady={!!revealed.terminal} evidenceReady={!!revealed.evidence} />
      <div className="page-width">
        <ChannelFlow ready={!!revealed.flow} />
      </div>
      <SocialProof />
      <Features />
      <UseCases />
      <HowItWorks />
      <Benefits />
      <EvaluationResults />
      <Pricing />
      <Faq />
      <FinalCta />
    </main>
  );
}

export function NotFoundPage() {
  return (
    <main className="page-width grid min-h-svh place-items-center text-center">
      <div>
        <h1 className="section-title">404 · Page not found</h1>
        <Button asChild className={cn(actionButtonClass, "mt-6")}>
          <Link to="/">Back to Bankai</Link>
        </Button>
      </div>
    </main>
  );
}

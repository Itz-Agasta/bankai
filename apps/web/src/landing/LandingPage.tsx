import "@fontsource-variable/inter";
import { useEffect } from "react";
import { useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { FramerModule, FramerPage } from "./FramerRenderer";
import { domTextReplacements } from "./bankai-content";

function usePageMotion() {
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;

    const revealTargets = [
      ...document.querySelectorAll<HTMLElement>(
        "[data-framer-node='Content'] > [data-node-id], [data-framer-node$='Header'] > [data-node-id]",
      ),
    ];
    revealTargets.forEach((element) => {
      element.dataset.reveal = "pending";
      element.classList.add(
        "motion-safe:transition-[opacity,translate,filter]",
        "motion-safe:duration-700",
        "motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)]",
        "motion-safe:data-[reveal=pending]:translate-y-[18px]",
        "motion-safe:data-[reveal=pending]:blur-[5px]",
        "motion-safe:data-[reveal=pending]:opacity-1",
      );
    });
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.reveal = "visible";
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8%", threshold: 0.08 },
    );
    revealTargets.forEach((element) => observer.observe(element));

    const dashboard = document.querySelector<HTMLElement>("[data-framer-node='DashboardStage']");
    const updateHeroTilt = () => {
      if (!dashboard) return;
      const rect = dashboard.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, 1 - rect.top / window.innerHeight));
      const tilt = (1 - progress) * (window.innerWidth < 810 ? 10 : 18);
      const scale = 0.9 + progress * 0.1;
      dashboard.style.transform = `perspective(1400px) rotateX(${tilt}deg) scale(${scale})`;
    };
    updateHeroTilt();
    window.addEventListener("scroll", updateHeroTilt, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateHeroTilt);
    };
  }, []);
}

function useBankaiContentPolish() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Bankai for Kaya — Site truth, verified";
    const rewriteTextNode = (node: Node) => {
      const value = node.nodeValue || "";
      const trimmed = value.trim();
      const replacement = domTextReplacements[trimmed];
      if (replacement !== undefined && replacement !== trimmed) {
        node.nodeValue = value.replace(trimmed, replacement);
      }
    };
    const rewrite = (root: Node) => {
      if (root.nodeType === Node.TEXT_NODE) {
        rewriteTextNode(root);
        return;
      }
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let current = walker.nextNode();
      while (current) {
        rewriteTextNode(current);
        current = walker.nextNode();
      }
      if (root instanceof Element) {
        // These exported buttons embed Framer page IDs instead of exposing link props.
        const templateLinks = [
          ['[data-node-id="jX7CG0a5T"] a[href="./"]', "#how-it-works"],
          [
            '[data-node-id="itAp3RqGX"] a[href="./"]',
            "https://github.com/Itz-Agasta/bankai/blob/main/docs/overview.md",
          ],
        ] as const;
        for (const [selector, href] of templateLinks) {
          if (root.matches(selector)) root.setAttribute("href", href);
          root.querySelectorAll(selector).forEach((link) => link.setAttribute("href", href));
        }
        const integrationLabels: Record<string, string> = {
          Slack: "Amber",
          Jira: "MCP",
          "Microsoft Teams": "Phone app",
          Gmail: "Field photos",
          Linear: "CLI",
          Zendesk: "HTTP API",
          "Google Drive": "Project data",
          Okta: "Human approval",
          GitHub: "Trace store",
          Salesforce: "Schedules",
          HubSpot: "Deliveries",
          Notion: "Submittals",
        };
        const images = root.matches("img") ? [root] : [...root.querySelectorAll("img")];
        images.forEach((image) => {
          if (image.getAttribute("alt") === "Metrivo")
            image.setAttribute("alt", "Bankai verification node");
          const replacement = integrationLabels[image.getAttribute("alt") || ""];
          if (replacement) image.setAttribute("alt", replacement);
        });
      }
    };
    const landing = document.getElementById("top");
    if (!landing) return;
    rewrite(landing);
    const observer = new MutationObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.type === "characterData") rewrite(entry.target);
        else if (entry.type === "attributes") rewrite(entry.target);
        else entry.addedNodes.forEach(rewrite);
      });
    });
    observer.observe(landing, {
      attributes: true,
      attributeFilter: ["style", "class", "href"],
      childList: true,
      subtree: true,
      characterData: true,
    });
    return () => {
      observer.disconnect();
      document.title = previousTitle;
    };
  }, []);
}

export default function LandingPage() {
  const reduceMotion = useReducedMotion();
  usePageMotion();
  useBankaiContentPolish();

  return (
    <main
      id="top"
      className="bankai-landing scheme-light w-full min-w-[320px] overflow-clip bg-background font-landing text-foreground [font-variant-numeric:normal] [font-synthesis:none] [text-rendering:geometricPrecision] motion-reduce:[&_*]:animate-none! motion-reduce:[&_*]:transition-none!"
    >
      <header className="fixed top-5 left-1/2 z-[1000] flex min-h-[60px] w-[min(1080px,calc(100%-40px))] -translate-x-1/2 items-center justify-between rounded-2xl border border-border bg-card/95 py-2 pr-2 pl-[18px] shadow-[0_18px_50px_#0a281e17] backdrop-blur-lg max-[900px]:top-3 max-[900px]:w-[calc(100%-24px)] max-[620px]:min-h-14 max-[620px]:pl-3.5">
        <a
          className="flex items-center gap-2.5 rounded-sm text-xl font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          href="#top"
          aria-label="Bankai home"
        >
          <span
            aria-hidden="true"
            className="relative size-6 after:absolute after:inset-[5px] after:rotate-45 after:border-2 after:content-[''] [&_i]:absolute [&_i]:size-[7px] [&_i]:rounded-full [&_i]:border-2"
          >
            <i className="top-0 left-[9px]" />
            <i className="top-[9px] left-0" />
            <i className="top-[9px] right-0" />
            <i className="bottom-0 left-[9px]" />
          </span>
          <span>Bankai</span>
          <small className="text-[11px] font-medium tracking-wide text-muted-foreground max-[620px]:hidden">
            for Kaya
          </small>
        </a>
        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-7 text-[15px] text-muted-foreground max-[900px]:hidden [&_a]:rounded-sm [&_a]:transition-colors [&_a:hover]:text-foreground [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-4 [&_a:focus-visible]:outline-ring"
        >
          <a href="#how-it-works">How it works</a>
          <a href="#proof">Proof</a>
          <a href="#faq">FAQ</a>
        </nav>
        <Button asChild className="h-11 rounded-xl px-5 max-[620px]:h-10 max-[620px]:px-3.5">
          <a href="/capture">Open Bankai</a>
        </Button>
      </header>
      <FramerPage />
      {!reduceMotion && <FramerModule id="mDWNA8t" props={{ enabled: true, smoothness: 0.5 }} />}
    </main>
  );
}

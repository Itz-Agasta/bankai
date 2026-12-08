import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { appUrl, navigation, repository, videoUrl } from "@/content";

function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 256 256" aria-hidden="true" className={className}>
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M104 48H208V152H104Z M128 72V128H184V72Z M48 104H152V208H48Z M72 128V184H128V128Z"
      />
      <path fill="var(--color-primary)" d="M104 104H152V152H104Z" />
    </svg>
  );
}

// hides while you scroll down, comes back as soon as you scroll up
function useHideOnScroll() {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let last = scrollY;
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const y = scrollY;
        const atBottom = y + innerHeight >= document.documentElement.scrollHeight - 8;
        if (Math.abs(y - last) < 6 && !atBottom) return;
        setHidden(y > last && y > 120 && !atBottom);
        last = y;
      });
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", onScroll);
    };
  }, []);
  return hidden;
}

// the last nav section whose top has passed the middle of the screen
function useCurrentSection() {
  const [current, setCurrent] = useState<string | null>(null);
  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      let found: string | null = null;
      for (const [, id] of navigation) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= innerHeight * 0.5) found = id;
      }
      setCurrent(found);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, []);
  return current;
}

export function Header() {
  const hidden = useHideOnScroll();
  const current = useCurrentSection();
  const reduced = useReducedMotion();
  return (
    <div
      className={cn(
        "sticky top-3 z-50 px-[max(4vw,16px)] transition-transform duration-300 ease-[cubic-bezier(0.44,0,0.56,1)] focus-within:translate-y-0 motion-reduce:transition-none",
        hidden && "-translate-y-[calc(100%+24px)]",
      )}
    >
      <nav
        aria-label="Main"
        className="mx-auto mt-3 flex h-14 max-w-[1180px] items-center justify-between gap-5 rounded-[14px] border border-line bg-[#0c0c0c]/70 pr-2.5 pl-4.5 backdrop-blur-xl"
      >
        <a href="/#top" className="flex items-center gap-2.5 text-[15px] font-semibold">
          <Mark className="size-5" />
          Bankai
        </a>
        <div className="hidden text-sm md:flex">
          {navigation.map(([label, id]) => (
            <a
              key={id}
              href={`/#${id}`}
              aria-current={current === id ? "location" : undefined}
              className={cn(
                "relative isolate rounded-lg px-3 py-1.5",
                current === id ? "text-white" : "text-muted-foreground hover:text-white",
              )}
            >
              <AnimatePresence>
                {current === id && (
                  <motion.span
                    layoutId="nav-pill"
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 rounded-lg bg-white/8"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={
                      reduced ? { duration: 0 } : { type: "spring", duration: 0.45, bounce: 0.15 }
                    }
                  />
                )}
              </AnimatePresence>
              {label}
            </a>
          ))}
          <a
            href={repository}
            className="rounded-lg px-3 py-1.5 text-muted-foreground hover:text-white"
          >
            GitHub
          </a>
        </div>
        <a href={appUrl} className="btn h-9 bg-white px-4 text-sm text-black hover:bg-white/90">
          Try the demo
        </a>
      </nav>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="page flex flex-wrap justify-between gap-4 py-9 text-sm">
        <span className="text-faint">
          Bankai by Team Vyse, for the Kaya AI Grand Challenge, Edition 2
        </span>
        <div className="flex gap-5">
          <a href={repository} className="text-muted-foreground hover:text-white">
            GitHub
          </a>
          <a href={appUrl} className="text-muted-foreground hover:text-white">
            App
          </a>
          <a href={videoUrl} className="text-muted-foreground hover:text-white">
            Video
          </a>
        </div>
      </div>
    </footer>
  );
}

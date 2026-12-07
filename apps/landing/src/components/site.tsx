import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { appUrl, navigation, repository, videoUrl } from "@/content";

function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 256 256" aria-hidden="true" className={className}>
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M96 40H216V160H96Z M122 66V134H190V66Z M40 96H160V216H40Z"
      />
      <path fill="var(--color-primary)" d="M122 96H160V134H122Z" />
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

export function Header() {
  const hidden = useHideOnScroll();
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
        <div className="hidden gap-6 text-sm md:flex">
          {navigation.map(([label, id]) => (
            <a key={id} href={`/#${id}`} className="text-muted-foreground hover:text-white">
              {label}
            </a>
          ))}
          <a href={repository} className="text-muted-foreground hover:text-white">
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

import { Link } from "@tanstack/react-router";
import { ArrowRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { footerNavigation, navigation, notesUrl, repository, startUrl } from "@/content";
import { cn } from "@/lib/utils";

export const actionButtonClass =
  "rounded-none px-3 font-button text-base font-medium tracking-[-0.04em]";

export function Action({
  children,
  href = startUrl,
  arrow = false,
  quiet = false,
  className,
}: {
  children: ReactNode;
  href?: string;
  arrow?: boolean;
  quiet?: boolean;
  className?: string;
}) {
  return (
    <Button
      asChild
      className={cn(
        actionButtonClass,
        quiet && "bg-transparent text-primary hover:bg-primary/10",
        className,
      )}
    >
      <a href={href} target="_blank" rel="noreferrer">
        {children}
        {arrow && <ArrowRight aria-hidden="true" />}
      </a>
    </Button>
  );
}

export function SectionHeading({
  label,
  children,
  className,
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className="mb-10">
      <p data-reveal="" className="mb-3 font-mono text-xs text-primary">
        [{label}]
      </p>
      <h2 data-reveal="heading" className={cn("section-title", className)}>
        {children}
      </h2>
    </div>
  );
}

function Logo() {
  return (
    <Link
      to="/"
      aria-label="Bankai home"
      className="inline-flex w-fit shrink-0 items-center gap-2 font-mono text-lg"
    >
      <img
        width="24"
        height="24"
        src="/bankai/favicon.svg?v=green"
        alt=""
        className="bankai-mark"
      />
      Bankai
    </Link>
  );
}

function NavLinks({ links }: { links: readonly (readonly [string, string])[] }) {
  return links.map(([label, hash]) => (
    <Link key={hash} to="/" hash={hash} className="transition-colors hover:text-primary">
      {label}
    </Link>
  ));
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pendingAnchor = useRef<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    const desktop = window.matchMedia("(min-width: 810px)");
    const onResize = () => {
      if (desktop.matches) setOpen(false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    desktop.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      desktop.removeEventListener("change", onResize);
    };
  }, []);

  return (
    <header className={cn("site-header fixed inset-x-0 top-0 z-40", scrolled && "is-scrolled")}>
      <div className="page-width relative flex h-[72px] items-center justify-between min-[810px]:h-16">
        <Logo />
        <nav
          aria-label="Main navigation"
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-4 whitespace-nowrap text-[15px] min-[810px]:flex"
        >
          <NavLinks links={navigation} />
        </nav>
        <Action quiet={!scrolled} className="hidden h-8 px-2 min-[810px]:inline-flex">
          Try the demo
        </Action>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon-lg"
              aria-label="Open menu"
              className="min-[810px]:hidden"
            >
              <Menu aria-hidden="true" className="size-6" />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="bottom"
            showCloseButton={false}
            aria-describedby={undefined}
            className="mobile-menu h-dvh overflow-y-auto overscroll-contain border-0 duration-200 data-[state=closed]:duration-200 data-[state=open]:duration-250"
            onWheel={(event) => event.stopPropagation()}
            onCloseAutoFocus={(event) => {
              if (!pendingAnchor.current) return;
              const target = document.getElementById(pendingAnchor.current);
              pendingAnchor.current = null;
              if (target) {
                event.preventDefault();
                target.focus({ preventScroll: true });
              }
            }}
          >
            <SheetTitle className="sr-only">Main navigation</SheetTitle>
            <nav
              aria-label="Mobile navigation"
              className="m-auto flex flex-col items-center gap-3 px-4 py-12 text-center font-mono text-[clamp(1.75rem,9vw,2.5rem)] leading-tight tracking-[-0.04em]"
            >
              {navigation.map(([label, hash]) => (
                <SheetClose key={hash} asChild>
                  <Link
                    to="/"
                    hash={hash}
                    onClick={() => {
                      pendingAnchor.current = hash;
                    }}
                    className="transition-colors hover:text-primary"
                  >
                    {label}
                  </Link>
                </SheetClose>
              ))}
            </nav>
            <SheetClose asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Close menu"
                className="mb-12 self-center"
              >
                <X aria-hidden="true" className="size-7" />
              </Button>
            </SheetClose>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

export function Footer() {
  const socials = [
    ["GitHub", repository],
    ["Field demo", startUrl],
    ["Voice notes", notesUrl],
  ] as const;

  return (
    <footer className="border-t border-border">
      <div className="page-width grid gap-12 px-2 py-6 min-[810px]:grid-cols-[1fr_auto] min-[810px]:px-4 min-[810px]:py-10 min-[1200px]:px-0 min-[1200px]:py-12">
        <div className="flex min-h-[176px] flex-col items-start gap-6 min-[810px]:min-h-[189px]">
          <Logo />
          <p className="max-w-60 text-sm text-muted-foreground">
            Field verification for Kaya Atlas.
          </p>
        </div>
        <div className="grid min-h-[189px] w-full max-w-80 grid-cols-2 gap-8 min-[810px]:w-80 min-[1200px]:gap-16">
          <nav
            aria-label="Footer navigation"
            className="flex flex-col gap-2 text-sm text-muted-foreground"
          >
            <h2 className="mb-2 text-base text-foreground">Navigation</h2>
            <NavLinks links={footerNavigation} />
          </nav>
          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            <h2 className="mb-2 text-base text-foreground">Socials</h2>
            {socials.map(([name, href]) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="hover:text-primary"
              >
                {name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

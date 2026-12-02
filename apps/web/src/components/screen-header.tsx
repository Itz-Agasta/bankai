import { ChevronLeft } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "wouter";
import { ConnectionBadge } from "./connection-badge";

export function ScreenHeader({ title, back = "/" }: { title: ReactNode; back?: string }) {
  return (
    <header className="sticky top-0 z-10 flex h-[60px] items-center justify-between border-b border-line bg-canvas/90 px-4 backdrop-blur">
      <Link
        href={back}
        aria-label="Back"
        className="-ml-2.5 flex size-11 items-center justify-center rounded-full text-muted hover:text-ink"
      >
        <ChevronLeft className="size-[18px]" strokeWidth={1.6} />
      </Link>
      <span className="font-mono text-[13px] text-muted">{title}</span>
      <ConnectionBadge />
    </header>
  );
}

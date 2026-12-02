import type { ReactNode } from "react";
import { IconTile } from "@/components/icon-tile";
import type { Tone } from "@/lib/present";
import { cn } from "@/lib/utils";

export function QueueGroup({
  title,
  count,
  children,
}: {
  title: string;
  count: number;
  children: ReactNode;
}) {
  if (!count) return null;
  return (
    <section className="mt-4 first:mt-0">
      <h2 className="mb-1.5 flex items-baseline justify-between px-2 text-[13px] font-medium text-ink-2">
        {title}
        <span className="font-mono text-xs text-faint">{count}</span>
      </h2>
      <div className="flex flex-col gap-0.5">{children}</div>
    </section>
  );
}

export function QueueRow({
  on,
  tone,
  title,
  mono,
  sub,
  onClick,
}: {
  on: boolean;
  tone: Tone;
  title: string;
  mono: boolean;
  sub: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={on ? "true" : undefined}
      className={cn(
        "press grid w-full grid-cols-[32px_minmax(0,1fr)] items-center gap-3 rounded-row px-2 py-2 text-left hover:bg-well",
        on && "bg-surface shadow-[0_1px_2px_rgb(0_0_0/0.08)] hover:bg-surface",
      )}
    >
      <IconTile tone={tone} size="sm" />
      <span className="min-w-0">
        <span className={cn("block truncate text-sm", mono && "font-mono")}>{title}</span>
        <span className="block truncate text-xs text-muted">{sub}</span>
      </span>
    </button>
  );
}

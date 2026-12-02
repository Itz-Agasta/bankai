import { Check, CircleAlert, SquareMinus, User } from "lucide-react";
import type { Tone } from "@/lib/present";
import { cn } from "@/lib/utils";

export function StateIcon({ tone, className }: { tone: Tone; className?: string }) {
  const c = cn("size-4 shrink-0", className);
  if (tone === "pass")
    return <Check aria-hidden="true" strokeWidth={2.2} className={cn(c, "text-pass")} />;
  if (tone === "flag")
    return <CircleAlert aria-hidden="true" strokeWidth={2} className={cn(c, "text-flag")} />;
  if (tone === "block")
    return <SquareMinus aria-hidden="true" strokeWidth={2} className={cn(c, "text-block")} />;
  if (tone === "human")
    return <User aria-hidden="true" strokeWidth={2} className={cn(c, "text-ink")} />;
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={cn(c, "text-faint")}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeDasharray="2.5 3"
    >
      <circle cx="12" cy="12" r="8" />
    </svg>
  );
}

const TEXT: Record<Tone, string> = {
  pass: "text-pass",
  flag: "text-flag",
  block: "text-block",
  human: "text-ink",
  unknown: "text-faint",
};

export const toneText = (t: Tone) => TEXT[t];

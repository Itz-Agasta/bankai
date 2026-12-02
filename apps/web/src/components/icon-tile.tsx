import type { Tone } from "@/lib/present";
import { cn } from "@/lib/utils";
import { StateIcon } from "./state-icon";

export function IconTile({
  tone,
  size = "md",
  className,
}: {
  tone: Tone;
  size?: "sm" | "md";
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full",
        `tint-${tone}`,
        size === "sm" ? "size-8" : "size-10",
        className,
      )}
    >
      <StateIcon tone={tone} className={size === "sm" ? "size-4" : "size-[18px]"} />
    </span>
  );
}

import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const BASE =
  "inline-flex h-[46px] flex-1 items-center justify-center gap-2 rounded-full px-4 text-sm transition-[background-color,transform,opacity] duration-150 active:scale-[0.98] disabled:opacity-50";

export const primary = cn(BASE, "bg-ink font-medium text-canvas hover:bg-white");
export const secondary = cn(
  BASE,
  "border border-line-strong text-ink-2 hover:border-muted hover:text-ink",
);

export function Button({
  variant = "primary",
  className,
  ...p
}: ComponentProps<"button"> & { variant?: "primary" | "secondary" }) {
  return (
    <button
      type="button"
      className={cn(variant === "primary" ? primary : secondary, className)}
      {...p}
    />
  );
}

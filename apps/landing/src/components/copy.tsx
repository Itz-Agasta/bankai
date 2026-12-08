import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const icon =
  "absolute inset-0 m-auto size-4 transition-[opacity,scale,filter] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]";

export function CopyButton({ text, className }: { text: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? "Copied" : "Copy command"}
      className={cn(
        "press relative grid size-8 shrink-0 place-items-center rounded-md text-white/55 hover:bg-white/8 hover:text-white",
        className,
      )}
    >
      <Copy
        aria-hidden="true"
        className={cn(icon, copied ? "scale-50 opacity-0 blur-[2px]" : "scale-100 opacity-100")}
      />
      <Check
        aria-hidden="true"
        className={cn(
          icon,
          "text-primary",
          copied ? "scale-100 opacity-100" : "scale-50 opacity-0 blur-[2px]",
        )}
      />
      <span role="status" className="sr-only">
        {copied ? "Copied" : ""}
      </span>
    </button>
  );
}

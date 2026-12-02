import type { Citation } from "@bankai/schemas";
import { citeLabel } from "@/lib/present";
import { cn } from "@/lib/utils";

export function CitationChip({
  citation,
  onOpen,
  active,
}: {
  citation: Citation;
  onOpen: (c: Citation) => void;
  active?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={() => onOpen(citation)}
      title={citation.quote ?? citation.ref}
      className={cn(
        "inline-flex min-h-7 items-center rounded-chip border bg-white/[0.04] px-2 font-mono text-xs text-ink-2 transition-colors duration-150 hover:border-muted hover:text-ink",
        active ? "border-ink-2 text-ink" : "border-line-strong",
      )}
    >
      {citeLabel(citation)}
    </button>
  );
}

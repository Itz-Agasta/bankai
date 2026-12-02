import { useQuery } from "@tanstack/react-query";
import { ChevronDown, MapPin } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { api } from "@/lib/api";
import { cn } from "@/lib/utils";

export function LocationPicker({
  value,
  onChange,
  className,
}: {
  value: string | null;
  onChange: (l: string) => void;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const project = useQuery({ queryKey: ["project"], queryFn: api.project, staleTime: Infinity });
  const list = (project.data?.locations ?? []).filter((l) =>
    l.toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={value ? `Location: ${value}. Change location` : "Pick a location"}
        className={cn(
          "inline-flex h-10 items-center gap-2 rounded-full px-3.5 text-ink",
          className,
        )}
      >
        <MapPin aria-hidden="true" className="size-3.5 text-muted" strokeWidth={1.8} />
        <span className={cn("font-mono text-[13px]", !value && "text-muted")}>
          {value ?? "Location"}
        </span>
        <ChevronDown aria-hidden="true" className="size-3 text-muted" strokeWidth={2} />
      </button>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          side="bottom"
          className="max-h-[80dvh] gap-0 rounded-t-sheet border-line-strong bg-surface px-4 pb-6 pt-3"
        >
          <div aria-hidden="true" className="mx-auto mb-3 h-1 w-9 rounded-full bg-line-strong" />
          <SheetTitle className="text-[15px] font-medium">Where are you?</SheetTitle>
          <SheetDescription className="mt-1 text-[13px] text-muted">
            Pick the room or pad from the drawings. Bankai never uses GPS.
          </SheetDescription>
          <label className="sr-only" htmlFor="loc-q">
            Filter locations
          </label>
          <input
            id="loc-q"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Filter, e.g. PAD or HALL"
            autoComplete="off"
            className="mt-4 h-11 rounded-chip border border-line-strong bg-white/[0.02] px-3 font-mono text-sm text-ink-2 outline-none placeholder:font-sans placeholder:text-faint focus:border-ink-2"
          />
          <ul className="mt-2 overflow-y-auto">
            {project.isError ? (
              <li className="py-3 text-sm text-muted">{project.error.message}</li>
            ) : null}
            {list.map((l) => (
              <li key={l}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(l);
                    setOpen(false);
                    setQ("");
                  }}
                  className={cn(
                    "flex h-11 w-full items-center justify-between rounded-chip px-3 font-mono text-sm hover:bg-white/[0.04]",
                    l === value ? "text-ink" : "text-ink-2",
                  )}
                >
                  {l}
                  {l === value ? (
                    <span className="font-sans text-xs text-muted">current</span>
                  ) : null}
                </button>
              </li>
            ))}
          </ul>
        </SheetContent>
      </Sheet>
    </>
  );
}

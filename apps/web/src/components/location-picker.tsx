import { useQuery } from "@tanstack/react-query";
import { Check, ChevronDown, MapPin, Search } from "lucide-react";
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
        onClick={() => {
          if (project.isError) void project.refetch();
          setOpen(true);
        }}
        aria-label={value ? `Location: ${value}. Change location` : "Pick a location"}
        className={cn(
          "inline-flex h-10 items-center gap-2 rounded-full px-3.5 text-ink",
          className,
        )}
      >
        <MapPin aria-hidden="true" className="size-3.5 text-muted" strokeWidth={1.8} />
        <span className={cn("font-mono text-[13px]", !value && "text-muted")}>
          {value ?? "Pick"}
        </span>
        <ChevronDown aria-hidden="true" className="size-3 text-muted" strokeWidth={2} />
      </button>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          side="bottom"
          className="flex max-h-[82dvh] flex-col gap-0 rounded-t-sheet border-0 bg-canvas px-4 pb-[calc(env(safe-area-inset-bottom,0px)+16px)] pt-3"
        >
          <div
            aria-hidden="true"
            className="mx-auto mb-4 h-1 w-9 shrink-0 rounded-full bg-line-strong"
          />
          <SheetTitle className="text-lg font-semibold tracking-[-0.01em]">
            Where are you?
          </SheetTitle>
          <SheetDescription className="mt-1 text-sm text-muted">
            Pick the room or pad from the drawings. Bankai never uses GPS.
          </SheetDescription>
          <label className="mt-4 flex h-12 shrink-0 items-center gap-2.5 rounded-row bg-surface px-3.5 focus-within:ring-2 focus-within:ring-ink-2">
            <Search aria-hidden="true" className="size-[18px] text-faint" strokeWidth={1.8} />
            <span className="sr-only">Filter locations</span>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search, e.g. PAD or HALL…"
              name="location-search"
              spellCheck={false}
              autoComplete="off"
              autoCapitalize="characters"
              enterKeyHint="search"
              className="min-w-0 flex-1 bg-transparent text-base text-ink outline-none placeholder:text-faint"
            />
          </label>
          <ul className="mt-3 min-h-0 flex-1 overflow-y-auto overscroll-contain rounded-panel bg-surface">
            {project.isError ? (
              <li className="px-4 py-3 text-sm text-muted">{project.error.message}</li>
            ) : null}
            {list.map((l) => (
              <li key={l} className="border-t border-line first:border-t-0">
                <button
                  type="button"
                  onClick={() => {
                    onChange(l);
                    setOpen(false);
                    setQ("");
                  }}
                  className="press flex h-12 w-full items-center justify-between px-4 font-mono text-[15px] text-ink active:bg-well"
                >
                  {l}
                  {l === value ? (
                    <Check aria-label="current" className="size-4 text-ink" strokeWidth={2.2} />
                  ) : null}
                </button>
              </li>
            ))}
            {project.data && !list.length ? (
              <li className="px-4 py-3 text-sm text-muted">No location matches “{q}”.</li>
            ) : null}
          </ul>
        </SheetContent>
      </Sheet>
    </>
  );
}

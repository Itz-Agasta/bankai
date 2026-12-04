import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";

export type SampleItem = { key: string; lead: ReactNode; title: ReactNode; shows: string };

/** A list of sample inputs in a bottom sheet, styled like the add-photo sheet. */
export function SampleSheet({
  open,
  title,
  description,
  items,
  onClose,
  onPick,
}: {
  open: boolean;
  title: string;
  description: string;
  items: SampleItem[];
  onClose: () => void;
  onPick: (key: string) => void;
}) {
  return (
    <Sheet open={open} onOpenChange={(o) => !o && onClose()}>
      <SheetContent
        side="bottom"
        className="max-h-[85dvh] gap-0 overflow-y-auto overscroll-contain rounded-t-sheet border-0 bg-canvas px-4 pb-[calc(env(safe-area-inset-bottom,0px)+16px)] pt-3"
      >
        <div aria-hidden="true" className="mx-auto mb-4 h-1 w-9 rounded-full bg-line-strong" />
        <SheetTitle className="text-lg font-semibold tracking-[-0.01em]">{title}</SheetTitle>
        <SheetDescription className="mt-1 text-sm text-muted">{description}</SheetDescription>
        <ul className="mt-4 overflow-hidden rounded-panel bg-surface">
          {items.map((it, i) => (
            <li key={it.key}>
              {i ? <div className="ml-[72px] h-px bg-line" /> : null}
              <button
                type="button"
                className="press grid min-h-16 w-full grid-cols-[40px_minmax(0,1fr)_auto] items-center gap-4 px-4 py-3 text-left active:bg-well"
                onClick={() => {
                  onPick(it.key);
                  onClose();
                }}
              >
                {it.lead}
                <span className="min-w-0">
                  <span className="block truncate text-base">{it.title}</span>
                  <span className="mt-0.5 block truncate text-[13px] text-muted">{it.shows}</span>
                </span>
                <ChevronRight className="size-3.5 text-faint" strokeWidth={2} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      </SheetContent>
    </Sheet>
  );
}

/** The row that opens a sample sheet. */
export function SampleRow({
  label,
  icon,
  disabled,
  onOpen,
}: {
  label: string;
  icon: ReactNode;
  disabled?: boolean;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onOpen}
      className="press grid min-h-16 w-full grid-cols-[40px_minmax(0,1fr)_auto] items-center gap-3.5 rounded-panel bg-surface px-4 py-3 text-left active:bg-well disabled:opacity-50"
    >
      <span className="flex size-10 items-center justify-center rounded-full bg-well">{icon}</span>
      <span className="text-base">{label}</span>
      <ChevronRight className="size-3.5 text-faint" strokeWidth={2} aria-hidden="true" />
    </button>
  );
}

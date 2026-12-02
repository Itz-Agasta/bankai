import type { CheckName, Citation } from "@bankai/schemas";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { EvidencePanel } from "./evidence";

export function EvidenceSheet({
  citation,
  check,
  onClose,
}: {
  citation: Citation | null;
  check?: CheckName;
  onClose: () => void;
}) {
  return (
    <Sheet open={citation !== null} onOpenChange={(o) => !o && onClose()}>
      <SheetContent
        side="bottom"
        className="max-h-[85dvh] gap-0 overflow-y-auto rounded-t-sheet border-line-strong bg-surface px-4 pb-8 pt-3"
      >
        <div aria-hidden="true" className="mx-auto mb-3 h-1 w-9 rounded-full bg-line-strong" />
        <SheetTitle className="sr-only">Evidence</SheetTitle>
        <SheetDescription className="sr-only">
          The project record this check cites.
        </SheetDescription>
        {citation ? <EvidencePanel citation={citation} check={check} /> : null}
      </SheetContent>
    </Sheet>
  );
}

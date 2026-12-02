import type { Check } from "@bankai/schemas";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { checkView, citationsInOrder, reasonText } from "@/lib/present";
import { EvidencePanel } from "@/components/evidence";
import { IconTile } from "@/components/icon-tile";

export function CheckEvidence({ check }: { check: Check }) {
  const cites = citationsInOrder(check);
  if (!cites.length)
    return (
      <p className="text-sm text-muted">
        No record was cited for this check, so it is not counted as a pass.
      </p>
    );
  return (
    <div className="flex flex-col gap-4">
      {cites.map((c) => (
        <EvidencePanel key={`${c.kind}:${c.ref}`} citation={c} />
      ))}
    </div>
  );
}

function CheckDetail({ check }: { check: Check }) {
  const v = checkView(check);
  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-3">
        <IconTile tone={v.tone} />
        <div>
          <div className="text-lg font-semibold tracking-[-0.01em]">{v.label}</div>
          <div className="text-sm text-muted">
            {v.tone === "unknown" ? "Not judged" : reasonText(check.reason)}
          </div>
        </div>
      </div>
      <CheckEvidence check={check} />
    </div>
  );
}

export function CheckSheet({ check, onClose }: { check: Check | null; onClose: () => void }) {
  return (
    <Sheet open={check !== null} onOpenChange={(o) => !o && onClose()}>
      <SheetContent
        side="bottom"
        className="max-h-[88dvh] gap-0 overflow-y-auto overscroll-contain rounded-t-sheet border-0 bg-canvas px-4 pb-[calc(env(safe-area-inset-bottom,0px)+24px)] pt-3"
      >
        <div aria-hidden="true" className="mx-auto mb-4 h-1 w-9 rounded-full bg-line-strong" />
        <SheetTitle className="sr-only">{check ? checkView(check).label : "Check"}</SheetTitle>
        <SheetDescription className="sr-only">
          The project records this check cites.
        </SheetDescription>
        {check ? <CheckDetail check={check} /> : null}
      </SheetContent>
    </Sheet>
  );
}

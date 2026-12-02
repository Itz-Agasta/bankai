import { useState } from "react";
import { IconTile } from "@/components/icon-tile";
import { PhotoBox } from "@/components/photo-box";
import { UpdateCard } from "@/components/update-card";
import { CheckRows, sortedChecks } from "@/components/verdict/check-rows";
import { CheckEvidence } from "@/components/verdict/check-sheet";
import { VerdictHero } from "@/components/verdict/verdict-hero";
import { X } from "lucide-react";
import { checkView, reasonText } from "@/lib/present";
import { firstPhoto } from "@/lib/region";
import { useVerdict } from "@/lib/verdicts";

export function VerdictPane({
  id,
  wide,
  inspect,
  onInspect,
}: {
  id: string;
  wide: boolean;
  inspect: string | null;
  onInspect: (name: string | null) => void;
}) {
  const q = useVerdict(id);
  const [inline, setInline] = useState<string | null | undefined>(undefined);
  if (q.isPending) return <div className="h-64 animate-pulse rounded-card bg-surface" />;
  if (q.isError) return <p className="text-sm text-muted">{q.error.message}</p>;
  const v = q.data.verdict;
  const photo = firstPhoto(v);
  const first = sortedChecks(v)[0];
  // Narrow: the first failing or unjudged check starts expanded inline. Wide: nothing opens until asked.
  const inlineActive =
    inline === undefined ? (first && first.result !== "pass" ? first.name : null) : inline;
  const active = wide ? inspect : inlineActive;
  return (
    <div className="flex flex-col gap-3">
      <h1 className="mb-1 text-[34px] font-semibold leading-[1.1] tracking-[-0.025em]">
        {v.subject_tag ?? "Unknown unit"}
      </h1>
      <VerdictHero
        verdict={v}
        aside={photo ? <PhotoBox photo={photo} className="h-full min-h-32" /> : undefined}
      />
      <h2 className="mx-1 mt-4 text-[15px] font-medium text-ink-2">Checks</h2>
      <CheckRows
        verdict={v}
        active={active ?? undefined}
        onOpen={(c) =>
          wide
            ? onInspect(inspect === c.name ? null : c.name)
            : setInline(inlineActive === c.name ? null : c.name)
        }
        expanded={wide ? undefined : (c) => <CheckEvidence check={c} />}
        stagger={false}
      />
      {q.data.proposals.map((u) => (
        <UpdateCard key={u.id} update={u} />
      ))}
      <p className="mt-2 px-1 text-xs text-faint">Same result Amber gets over MCP.</p>
    </div>
  );
}

export function Inspector({
  id,
  name,
  onClose,
}: {
  id: string;
  name: string;
  onClose: () => void;
}) {
  const c = useVerdict(id).data?.verdict.checks.find((k) => k.name === name);
  if (!c) return null;
  const v = checkView(c);
  return (
    <div key={name} className="inspect-in flex h-full w-[440px] flex-col">
      <div className="flex shrink-0 items-center gap-3 border-b border-line px-5 py-4">
        <IconTile tone={v.tone} size="sm" />
        <div className="min-w-0 flex-1">
          <div className="text-base font-semibold">{v.label}</div>
          <div className="truncate text-[13px] text-muted">
            {v.tone === "unknown" ? "Not judged" : reasonText(c.reason)}
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close evidence"
          className="press flex size-9 items-center justify-center rounded-full bg-well text-muted hover:text-ink"
        >
          <X className="size-4" strokeWidth={2} />
        </button>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5">
        <CheckEvidence check={c} />
      </div>
    </div>
  );
}

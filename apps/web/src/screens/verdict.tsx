import type { Check } from "@bankai/schemas";
import { ChevronRight } from "lucide-react";
import { Link, useParams } from "wouter";
import { CheckRows } from "@/components/verdict/check-rows";
import { CheckSheet } from "@/components/verdict/check-sheet";
import { Page, SectionLabel } from "@/components/page";
import { PhotoBox } from "@/components/photo-box";
import { UpdateCard } from "@/components/update-card";
import { VerdictHero } from "@/components/verdict/verdict-hero";
import { useCheckParam } from "@/hooks/use-check-param";
import { useLinkedNote } from "@/lib/notes";
import { firstPhoto } from "@/lib/region";
import { useVerdict } from "@/lib/verdicts";

function LinkedNote({ verdictId }: { verdictId: string }) {
  const slot = useLinkedNote(verdictId).data;
  if (!slot) return null;
  if ("error" in slot)
    return <p className="px-1 text-[13px] text-muted">Your note wasn't processed: {slot.error}</p>;
  const n = slot.run.result.updates.length;
  return (
    <Link
      href={`/notes/${slot.run.result.id}`}
      className="press flex min-h-16 items-center justify-between rounded-panel bg-surface px-4 text-base"
    >
      <span>Your voice note</span>
      <span className="flex items-center gap-1.5 text-[13px] text-muted">
        {n ? `${n} update${n > 1 ? "s" : ""} to review` : `${slot.run.result.claims.length} claims`}
        <ChevronRight className="size-3.5" strokeWidth={2} aria-hidden="true" />
      </span>
    </Link>
  );
}

export function VerdictScreen() {
  const { id = "" } = useParams<{ id: string }>();
  const q = useVerdict(id);
  const [open, setOpen] = useCheckParam();
  const v = q.data?.verdict;
  const photo = v ? firstPhoto(v) : null;
  const lead =
    v?.checks.find((c) => c.result === "fail") ?? v?.checks.find((c) => c.result === "unknown");
  const sheet: Check | null = (v && open && v.checks.find((c) => c.name === open)) || null;
  return (
    <Page title={v ? (v.subject_tag ?? "Unknown unit") : "Checking"} back="/capture">
      {q.isPending ? (
        <div className="h-64 animate-pulse rounded-card bg-surface" />
      ) : q.isError || !v ? (
        <p className="text-sm text-muted">{q.error?.message ?? "Verdict not found."}</p>
      ) : (
        <>
          <VerdictHero verdict={v} onEvidence={lead ? () => setOpen(lead.name) : undefined} />
          {photo ? <PhotoBox photo={photo} className="h-36" /> : null}
          <SectionLabel>Checks</SectionLabel>
          <CheckRows verdict={v} onOpen={(c) => setOpen(c.name)} />
          {q.data.proposals.length ? <SectionLabel>Proposed updates</SectionLabel> : null}
          {q.data.proposals.map((u, i) => (
            <UpdateCard key={u.id} update={u} index={i} total={q.data.proposals.length} />
          ))}
          <LinkedNote verdictId={id} />
          <CheckSheet check={sheet} onClose={() => setOpen(null)} />
        </>
      )}
    </Page>
  );
}

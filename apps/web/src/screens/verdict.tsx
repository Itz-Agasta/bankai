import type { Citation, Verdict } from "@bankai/schemas";
import { Camera } from "lucide-react";
import { Link, useParams } from "wouter";
import { CheckList } from "@/components/check-list";
import { EvidenceSheet } from "@/components/evidence-sheet";
import { PhotoBox } from "@/components/photo-box";
import { ScreenHeader } from "@/components/screen-header";
import { StatusLine } from "@/components/status-line";
import { primary, secondary } from "@/components/ui-button";
import { useCiteParam } from "@/hooks/use-cite-param";
import { headline, leadCitation, reasonText } from "@/lib/present";
import { firstPhoto } from "@/lib/region";
import { UpdateCard } from "@/components/update-card";
import { useLinkedNote } from "@/lib/notes";
import { useVerdict } from "@/lib/verdicts";

function summary(v: Verdict): string | null {
  const fail = v.checks.find((c) => c.result === "fail");
  if (fail) return reasonText(fail.reason);
  if (v.retake_request) return null;
  if (v.status === "needs_human") return "Bankai won't guess. A person should confirm this one.";
  return null;
}

function LinkedNote({ verdictId }: { verdictId: string }) {
  const slot = useLinkedNote(verdictId).data;
  if (!slot) return null;
  if ("error" in slot)
    return <p className="text-[13px] text-muted">Your note wasn't processed: {slot.error}</p>;
  const n = slot.run.result.updates.length;
  return (
    <Link
      href={`/notes/${slot.run.result.id}`}
      className="flex items-center justify-between rounded-panel border border-line-strong bg-surface px-4 py-3.5 text-sm hover:border-muted"
    >
      <span>Your voice note</span>
      <span className="text-[13px] text-muted">
        {n ? `${n} update${n > 1 ? "s" : ""} to review` : `${slot.run.result.claims.length} claims`}
      </span>
    </Link>
  );
}

function citedBy(v: Verdict, c: Citation | null) {
  return c
    ? v.checks.find((k) => k.citations.some((x) => x.kind === c.kind && x.ref === c.ref))?.name
    : undefined;
}

export function VerdictBody({
  verdict,
  onCite,
  active,
}: {
  verdict: Verdict;
  onCite: (c: Citation) => void;
  active?: string;
}) {
  const photo = firstPhoto(verdict);
  const text = summary(verdict);
  return (
    <div className="flex flex-col gap-4">
      <section aria-label="Verdict" className="flex flex-col gap-2.5">
        <StatusLine verdict={verdict} />
        <h1 className="text-[28px] font-medium leading-[1.15] tracking-[-0.02em] lg:text-[32px]">
          {headline(verdict)}
        </h1>
        {text ? <p className="max-w-[62ch] text-sm leading-normal text-muted">{text}</p> : null}
        {verdict.candidates.length > 1 ? (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-faint">Could be</span>
            {verdict.candidates.map((t) => (
              <span
                key={t}
                className="rounded-chip border border-line-strong bg-white/[0.03] px-2.5 py-1 font-mono text-[13px] text-ink-2"
              >
                {t}
              </span>
            ))}
          </div>
        ) : null}
      </section>
      {verdict.retake_request ? (
        <section
          aria-label="Retake request"
          className="rounded-panel border border-line-strong bg-surface px-4 py-3.5"
        >
          <div className="text-[15px] font-medium">Retake the {verdict.retake_request.region}</div>
          <p className="mt-1 text-[13px] leading-normal text-muted">
            {reasonText(verdict.retake_request.why)}
          </p>
        </section>
      ) : null}
      {photo ? <PhotoBox photo={photo} className="h-32 lg:h-56" /> : null}
      <CheckList verdict={verdict} onCite={onCite} active={active} />
    </div>
  );
}

export function VerdictScreen() {
  const { id = "" } = useParams<{ id: string }>();
  const q = useVerdict(id);
  const [cite, setCite, raw] = useCiteParam();
  const v = q.data?.verdict;
  const firstCite = v?.checks
    .find((c) => c.result === "fail")
    ?.citations.find((x) => x.kind !== "photo_region");
  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col">
      <ScreenHeader title={v?.subject_tag ?? "verdict"} />
      <main className="flex-1 px-4 py-5">
        {q.isPending ? (
          <div className="h-64 animate-pulse rounded-panel bg-surface" />
        ) : q.isError || !v ? (
          <p className="text-sm text-muted">{q.error?.message ?? "Verdict not found."}</p>
        ) : (
          <div className="flex flex-col gap-4">
            <VerdictBody verdict={v} onCite={setCite} active={raw} />
            {q.data.proposals.map((u, i) => (
              <UpdateCard key={u.id} update={u} index={i} total={q.data.proposals.length} />
            ))}
            <LinkedNote verdictId={id} />
          </div>
        )}
      </main>
      {v ? (
        <footer className="sticky bottom-0 flex gap-2 bg-canvas px-4 pb-6 pt-3.5">
          {v.retake_request ? (
            <>
              <Link href="/" className={secondary}>
                Check another
              </Link>
              <Link
                href={`/capture?retake=${encodeURIComponent(v.retake_request.region)}`}
                className={primary}
              >
                <Camera className="size-4" strokeWidth={1.8} aria-hidden="true" />
                Retake
              </Link>
            </>
          ) : (
            <>
              <Link href="/" className={secondary}>
                Check another
              </Link>
              {firstCite ? (
                <button type="button" className={primary} onClick={() => setCite(firstCite)}>
                  Open evidence
                </button>
              ) : null}
            </>
          )}
        </footer>
      ) : null}
      {v ? (
        <EvidenceSheet citation={cite} check={citedBy(v, cite)} onClose={() => setCite(null)} />
      ) : null}
    </div>
  );
}

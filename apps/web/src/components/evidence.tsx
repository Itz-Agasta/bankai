import type { Citation } from "@bankai/schemas";
import { useQuery } from "@tanstack/react-query";
import { ApiError, api } from "@/lib/api";
import { citeLabel } from "@/lib/present";
import { RecordView } from "./record-view";

const KIND: Record<Citation["kind"], string> = {
  po_line: "Purchase order line",
  submittal: "Submittal register",
  drawing: "Drawing register",
  equipment_schedule_row: "Equipment schedule",
  schedule_activity: "Schedule activity",
  delivery_line: "Delivery ticket line",
  photo_region: "Your photo",
  audio_span: "Your voice note",
  decision: "Decision log",
  action_item: "Action items",
};

export function EvidencePanel({ citation }: { citation: Citation }) {
  const q = useQuery({
    queryKey: ["evidence", citation.kind, citation.ref],
    queryFn: () => api.evidence(citation),
    staleTime: Infinity,
    retry: false,
  });
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between gap-3 px-1">
        <span className="text-[13px] text-muted">{KIND[citation.kind]}</span>
        {citation.kind !== "photo_region" ? (
          <span className="font-mono text-[13px] text-ink-2">{citeLabel(citation)}</span>
        ) : null}
      </div>
      {citation.quote ? <p className="px-1 text-[13px] text-muted">“{citation.quote}”</p> : null}
      {q.isPending ? (
        <div className="h-28 animate-pulse rounded-panel bg-surface" />
      ) : q.isError ? (
        <p className="rounded-panel bg-surface px-4 py-3 text-sm text-muted">
          {q.error instanceof ApiError && q.error.code === "NOT_FOUND"
            ? "Record not found."
            : q.error.message}{" "}
          <span className="font-mono text-faint">{citation.ref}</span>
        </p>
      ) : (
        <RecordView record={q.data.record} />
      )}
    </div>
  );
}

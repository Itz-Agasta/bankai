import type { Citation } from "@bankai/schemas";
import { useQuery } from "@tanstack/react-query";
import { ApiError, api } from "@/lib/api";
import { checkLabel, citeLabel } from "@/lib/present";
import type { CheckName } from "@bankai/schemas";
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

export function EvidencePanel({ citation, check }: { citation: Citation; check?: CheckName }) {
  const q = useQuery({
    queryKey: ["evidence", citation.kind, citation.ref],
    queryFn: () => api.evidence(citation),
    staleTime: Infinity,
    retry: false,
  });
  return (
    <div className="flex flex-col gap-3.5">
      <div>
        <div className="text-xs text-faint">
          {check ? `${checkLabel(check)} check cites` : "Cited record"}
        </div>
        <div className="mt-0.5 font-mono text-lg">{citeLabel(citation)}</div>
        {citation.quote ? <p className="mt-1 text-[13px] text-muted">"{citation.quote}"</p> : null}
      </div>
      {q.isPending ? (
        <div className="h-28 animate-pulse rounded-panel border border-line bg-surface" />
      ) : q.isError ? (
        <p className="text-sm text-muted">
          {q.error instanceof ApiError && q.error.code === "NOT_FOUND"
            ? "Record not found."
            : q.error.message}{" "}
          <span className="font-mono text-faint">{citation.ref}</span>
        </p>
      ) : (
        <RecordView record={q.data.record} title={KIND[citation.kind]} />
      )}
    </div>
  );
}

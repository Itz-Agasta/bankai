import { parsePhotoRef } from "@/lib/region";
import { PhotoBox } from "./photo-box";

type Row = Record<string, unknown>;

function show(v: unknown): string {
  if (v === null || v === undefined || v === "") return "none";
  if (Array.isArray(v)) return v.map(show).join(", ");
  if (typeof v === "object") return JSON.stringify(v);
  return String(v);
}

function Panel({ row, title }: { row: Row; title?: string }) {
  return (
    <div className="overflow-hidden rounded-panel bg-surface">
      {title ? <div className="px-4 pb-1 pt-3 text-xs text-muted">{title}</div> : null}
      <dl>
        {Object.entries(row).map(([k, v]) => (
          <div
            key={k}
            className="grid grid-cols-[110px_minmax(0,1fr)] gap-2 border-t border-line px-4 py-2.5 text-sm first:border-t-0"
          >
            <dt className="text-faint">{k.replaceAll("_", " ")}</dt>
            <dd className="break-words font-mono text-ink">{show(v)}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function RecordView({ record }: { record: unknown }) {
  if (record === null)
    return <p className="text-sm text-muted">Proposed new record, not in the project yet.</p>;
  if (Array.isArray(record))
    return (
      <div className="flex flex-col gap-3">
        {record.map((r, i) => (
          <Panel key={i} row={r as Row} />
        ))}
      </div>
    );
  if (record && typeof record === "object") {
    const r = record as Row;
    if (
      typeof r.file === "string" &&
      typeof r.region === "string" &&
      !String(r.file).endsWith(".webm")
    )
      return <PhotoBox photo={parsePhotoRef(`${r.file}#${r.region}`)} className="aspect-[4/3]" />;
    return <Panel row={r} />;
  }
  return <p className="font-mono text-sm text-muted">{show(record)}</p>;
}

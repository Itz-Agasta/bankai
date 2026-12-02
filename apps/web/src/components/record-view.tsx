import { useState } from "react";
import { parsePhotoRef } from "@/lib/region";
import { PhotoBox } from "./photo-box";

type Row = Record<string, unknown>;

function show(v: unknown): string {
  if (v === null || v === undefined || v === "") return "none";
  if (Array.isArray(v)) return v.map(show).join(", ");
  if (typeof v === "object") return JSON.stringify(v);
  return String(v);
}

const FOLD = 6;

function Panel({ row, title }: { row: Row; title?: string }) {
  const [all, setAll] = useState(false);
  const entries = Object.entries(row);
  const shown = all ? entries : entries.slice(0, FOLD);
  return (
    <div className="overflow-hidden rounded-panel bg-surface">
      {title ? <div className="px-4 pb-1 pt-3 text-xs text-muted">{title}</div> : null}
      <dl>
        {shown.map(([k, v]) => (
          <div
            key={k}
            className="grid grid-cols-[110px_minmax(0,1fr)] gap-2 border-t border-line px-4 py-2.5 text-sm first:border-t-0"
          >
            <dt className="text-faint">{k.replaceAll("_", " ")}</dt>
            <dd className="break-words font-mono text-ink">{show(v)}</dd>
          </div>
        ))}
      </dl>
      {entries.length > FOLD ? (
        <button
          type="button"
          onClick={() => setAll((a) => !a)}
          className="w-full border-t border-line px-4 py-2.5 text-left text-[13px] text-muted hover:text-ink"
        >
          {all ? "Show less" : `Show all ${entries.length}`}
        </button>
      ) : null}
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

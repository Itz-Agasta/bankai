import type { ClaimType } from "@bankai/schemas";
import { useMutation } from "@tanstack/react-query";
import { FileAudio, Mic, Square } from "lucide-react";
import { useRef } from "react";
import { useLocation, useParams } from "wouter";
import { ScreenHeader } from "@/components/screen-header";
import { Transcript } from "@/components/transcript";
import { primary, secondary } from "@/components/ui-button";
import { UpdateCard } from "@/components/update-card";
import { useElapsed } from "@/hooks/use-elapsed";
import { useRecorder } from "@/hooks/use-recorder";
import { api } from "@/lib/api";
import { type NoteView, seedNote, useNote } from "@/lib/notes";
import { citeLabel, clock, reasonText } from "@/lib/present";

const TYPE: Record<ClaimType, string> = {
  status: "Status",
  date_change: "Date change",
  issue: "Issue",
  decision: "Decision",
  action_item: "Action item",
};

function NoteBody({ note }: { note: NoteView }) {
  const { result } = note;
  const words = note.transcript ?? [];
  return (
    <div className="flex flex-col gap-4">
      {words.length ? (
        <Transcript run={{ result, transcript: words, dropped: note.dropped ?? [] }} />
      ) : null}
      <ul aria-label="Claims" className="overflow-hidden rounded-panel border border-line">
        {result.claims.map((c) => (
          <li
            key={c.id}
            className="grid grid-cols-[52px_minmax(0,1fr)] gap-2.5 border-t border-line px-3.5 py-3 text-[13px] first:border-t-0"
          >
            <span className="font-mono text-faint">{citeLabel(c.span)}</span>
            <div className="flex flex-col gap-0.5">
              <span>{c.text}</span>
              <span className="text-xs text-faint">{TYPE[c.type]}</span>
            </div>
          </li>
        ))}
        {(note.dropped ?? []).map((d, i) => (
          <li
            key={`d${i}`}
            className="grid grid-cols-[52px_minmax(0,1fr)] gap-2.5 border-t border-line px-3.5 py-3 text-[13px] text-faint first:border-t-0"
          >
            <span className="font-mono">
              {words[d.word_start] ? clock(words[d.word_start]!.start) : ""}
            </span>
            <div className="flex flex-col gap-0.5">
              <span className="line-through">
                {words
                  .slice(d.word_start, d.word_end + 1)
                  .map((w) => w.text)
                  .join(" ") || TYPE[d.type]}
              </span>
              <span className="text-xs">Dropped: {reasonText(d.reason)}</span>
            </div>
          </li>
        ))}
        {!result.claims.length && !(note.dropped ?? []).length ? (
          <li className="px-3.5 py-3 text-[13px] text-muted">No claims found in this note.</li>
        ) : null}
      </ul>
      {result.updates.map((u, i) => (
        <UpdateCard key={u.id} update={u} index={i} total={result.updates.length} />
      ))}
    </div>
  );
}

export function NoteScreen() {
  const { id = "" } = useParams<{ id: string }>();
  const q = useNote(id);
  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col">
      <ScreenHeader title="voice note" back="/notes" />
      <main className="flex-1 px-4 py-5">
        {q.isPending ? (
          <div className="h-40 animate-pulse rounded-panel bg-surface" />
        ) : q.isError ? (
          <p className="text-sm text-muted">{q.error.message}</p>
        ) : (
          <NoteBody note={q.data} />
        )}
      </main>
    </div>
  );
}

export function NoteRecordScreen() {
  const [, navigate] = useLocation();
  const rec = useRecorder();
  const file = useRef<HTMLInputElement>(null);
  const send = useMutation({
    mutationFn: api.note,
    onSuccess: (run) => {
      seedNote(run);
      navigate(`/notes/${run.result.id}`);
    },
  });
  const elapsed = useElapsed(rec.recording || send.isPending);
  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col">
      <ScreenHeader title="voice note" />
      <main className="flex flex-1 flex-col gap-3 px-4 py-5">
        <h1 className="text-[28px] font-medium leading-[1.15] tracking-[-0.02em]">
          Talk through the walk
        </h1>
        <p className="text-sm text-muted">
          Say tags and what changed. Bankai turns it into updates you approve. Nothing is written
          until you do.
        </p>
        {rec.error ? (
          <p role="alert" className="text-sm text-block">
            {rec.error}
          </p>
        ) : null}
        {send.isError ? (
          <p role="alert" className="text-sm text-block">
            {send.error.message}
          </p>
        ) : null}
        <input
          ref={file}
          type="file"
          accept="audio/*"
          hidden
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) send.mutate(f);
            e.target.value = "";
          }}
        />
      </main>
      <footer className="sticky bottom-0 flex gap-2 bg-canvas px-4 pb-6 pt-3.5">
        <button
          type="button"
          className={secondary}
          disabled={rec.recording || send.isPending}
          onClick={() => file.current?.click()}
        >
          <FileAudio className="size-4" strokeWidth={1.8} aria-hidden="true" />
          Audio file
        </button>
        {rec.recording ? (
          <button
            type="button"
            className={primary}
            onClick={async () => {
              const b = await rec.stop();
              if (b) send.mutate(b);
            }}
          >
            <Square className="size-3.5 fill-current" aria-hidden="true" />
            Stop <span className="font-mono">{elapsed}s</span>
          </button>
        ) : (
          <button
            type="button"
            className={primary}
            disabled={send.isPending}
            onClick={() => void rec.start()}
          >
            <Mic className="size-4" strokeWidth={1.8} aria-hidden="true" />
            {send.isPending ? `Processing ${elapsed}s` : "Record"}
          </button>
        )}
      </footer>
    </div>
  );
}

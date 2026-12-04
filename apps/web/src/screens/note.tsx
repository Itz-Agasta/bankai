import type { ClaimType } from "@bankai/schemas";
import { useMutation } from "@tanstack/react-query";
import { AudioLines, FileAudio, Mic, Square } from "lucide-react";
import { useRef, useState } from "react";
import { useLocation, useParams } from "wouter";
import { IconTile } from "@/components/icon-tile";
import { Page, SectionLabel } from "@/components/page";
import { SampleRow, SampleSheet } from "@/components/sample-sheet";
import { Transcript } from "@/components/notes/transcript";
import { primary, secondary } from "@/components/ui-button";
import { UpdateCard } from "@/components/update-card";
import { useElapsed } from "@/hooks/use-elapsed";
import { useRecorder } from "@/hooks/use-recorder";
import { api } from "@/lib/api";
import { type NoteView, seedNote, useNote } from "@/lib/notes";
import { citeLabel, clock, reasonText } from "@/lib/present";
import { SAMPLE_NOTES, sampleFile } from "@/lib/samples";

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
    <div className="flex flex-col gap-3">
      {words.length ? (
        <div className="rounded-panel bg-surface px-4 py-3.5">
          <Transcript run={{ result, transcript: words, dropped: note.dropped ?? [] }} />
        </div>
      ) : null}
      {result.status !== "confirmed" ? (
        <div className="flex items-center gap-3 rounded-panel bg-surface px-4 py-3.5">
          <IconTile tone={result.status === "flagged" ? "flag" : "human"} size="sm" />
          <p className="text-sm text-ink-2">
            {result.status === "flagged"
              ? "Flagged. Check the claims before you approve anything."
              : "Needs a person. Bankai couldn't ground everything you said."}
          </p>
        </div>
      ) : null}
      <SectionLabel>Claims</SectionLabel>
      <ul aria-label="Claims" className="overflow-hidden rounded-panel bg-surface">
        {result.claims.map((c) => (
          <li
            key={c.id}
            className="grid grid-cols-[48px_minmax(0,1fr)] gap-3 border-t border-line px-4 py-3 text-[15px] first:border-t-0"
          >
            <span className="pt-0.5 font-mono text-[13px] text-faint">{citeLabel(c.span)}</span>
            <div className="flex flex-col gap-0.5">
              <span>{c.text}</span>
              <span className="text-xs text-faint">{TYPE[c.type]}</span>
            </div>
          </li>
        ))}
        {(note.dropped ?? []).map((d, i) => (
          <li
            key={`d${i}`}
            className="grid grid-cols-[48px_minmax(0,1fr)] gap-3 border-t border-line px-4 py-3 text-[15px] text-faint first:border-t-0"
          >
            <span className="pt-0.5 font-mono text-[13px]">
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
          <li className="px-4 py-3 text-sm text-muted">No claims found in this note.</li>
        ) : null}
      </ul>
      {result.updates.length ? <SectionLabel>Proposed updates</SectionLabel> : null}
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
    <Page title="Voice note" back="/notes">
      {q.isPending ? (
        <div className="h-40 animate-pulse rounded-panel bg-surface" />
      ) : q.isError ? (
        <p className="text-sm text-muted">{q.error.message}</p>
      ) : (
        <NoteBody note={q.data} />
      )}
    </Page>
  );
}

export function NoteRecordScreen() {
  const [, navigate] = useLocation();
  const rec = useRecorder();
  const file = useRef<HTMLInputElement>(null);
  const [samplesOpen, setSamplesOpen] = useState(false);
  const send = useMutation({
    mutationFn: async (audio: Blob | string) =>
      api.note(typeof audio === "string" ? await sampleFile(audio) : audio),
    onSuccess: (run) => {
      seedNote(run);
      navigate(`/notes/${run.result.id}`);
    },
  });
  const elapsed = useElapsed(rec.recording || send.isPending);
  return (
    <Page
      title="Voice note"
      footer={
        <>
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
              {send.isPending ? `Processing… ${elapsed}s` : "Record"}
            </button>
          )}
        </>
      }
    >
      <p className="-mt-2 px-1 text-[15px] leading-normal text-muted">
        Talk through the walk. Say tags and what changed. Bankai turns it into updates you approve,
        and nothing is written until you do.
      </p>
      {rec.recording ? null : (
        <SampleRow
          label="Try a sample note"
          icon={<AudioLines className="size-5" strokeWidth={1.8} aria-hidden="true" />}
          disabled={send.isPending}
          onOpen={() => setSamplesOpen(true)}
        />
      )}
      {rec.recording ? (
        <div className="flex items-center gap-3 rounded-panel bg-surface px-4 py-4">
          <span className="size-2 animate-pulse rounded-full bg-block" />
          <span className="text-base">Recording</span>
          <span className="ml-auto font-mono text-sm text-muted">{elapsed}s</span>
        </div>
      ) : null}
      {rec.error ? (
        <p role="alert" className="px-1 text-sm text-block">
          {rec.error}
        </p>
      ) : null}
      {send.isError ? (
        <p role="alert" className="px-1 text-sm text-block">
          {send.error.message}
        </p>
      ) : null}
      <SampleSheet
        open={samplesOpen}
        title="Sample notes"
        description="Recorded with a synthetic voice on Project Alpha. Pick one to send it."
        items={SAMPLE_NOTES.map((n) => ({
          key: n.file,
          lead: (
            <span className="flex size-10 items-center justify-center rounded-full bg-well">
              <AudioLines className="size-5" strokeWidth={1.8} aria-hidden="true" />
            </span>
          ),
          title: n.said,
          shows: n.shows,
        }))}
        onClose={() => setSamplesOpen(false)}
        onPick={(k) => send.mutate(k)}
      />
      <input
        ref={file}
        type="file"
        accept=".wav,.mp3,.m4a,.ogg,.webm,.flac,audio/wav,audio/mpeg,audio/mp4,audio/ogg,audio/webm,audio/flac"
        hidden
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) send.mutate(f);
          e.target.value = "";
        }}
      />
    </Page>
  );
}

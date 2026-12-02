import type { NoteRun } from "@bankai/schemas";
import { spanSeconds, wordsInSpan } from "@/lib/transcript";

export function Transcript({ run }: { run: NoteRun }) {
  const claimed = new Set<number>();
  for (const c of run.result.claims) {
    const s = spanSeconds(c.span.ref);
    if (s) for (const w of wordsInSpan(run.transcript, s)) claimed.add(w.i);
  }
  return (
    <p className="text-[15px] leading-relaxed text-muted">
      {run.transcript.map((w) => (
        <span
          key={w.i}
          className={
            claimed.has(w.i) ? "text-ink underline decoration-faint underline-offset-4" : undefined
          }
        >
          {w.text}{" "}
        </span>
      ))}
    </p>
  );
}

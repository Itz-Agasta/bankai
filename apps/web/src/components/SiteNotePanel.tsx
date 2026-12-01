import { CheckCircle, ClipboardText, Question, Warning } from "@phosphor-icons/react";
import { type SiteNoteResponse } from "../lib/api";
import { ProposedUpdateApproval } from "./ProposedUpdateApproval";

export function SiteNotePanel({ response }: { response: SiteNoteResponse }) {
  const status = {
    confirmed: {
      title: "Voice note processed",
      summary: "Bankai grounded the note in the recorded audio.",
      Icon: CheckCircle,
    },
    flagged: {
      title: "Voice note flagged",
      summary: "Review the extracted claims before using this note.",
      Icon: Warning,
    },
    needs_human: {
      title: "Voice note needs a human",
      summary: "Bankai could not safely ground every claim in the recording.",
      Icon: Question,
    },
  }[response.status];
  const StatusIcon = status.Icon;

  return (
    <section className="site-note-result" aria-labelledby="site-note-result-title">
      <div className={`verdict-stamp verdict-stamp--${response.status}`}>
        <StatusIcon aria-hidden="true" weight="fill" />
        <div>
          <span id="site-note-result-title">{status.title}</span>
          <strong>
            {response.claims.length} grounded {response.claims.length === 1 ? "claim" : "claims"}
          </strong>
        </div>
      </div>
      <p className="verdict-summary">{status.summary}</p>
      <details className="note-transcript">
        <summary>
          <ClipboardText aria-hidden="true" />
          Review transcript
        </summary>
        <p>{response.transcript || "No transcript was returned."}</p>
      </details>
      {response.claims.length ? (
        <ul className="note-claims">
          {response.claims.map((claim) => (
            <li key={claim.id}>
              <strong>{claim.type.replaceAll("_", " ")}</strong>
              <span>{claim.text}</span>
            </li>
          ))}
        </ul>
      ) : null}
      {response.updates.map((update) => (
        <ProposedUpdateApproval
          key={update.id}
          update={update}
          title={`Change ${update.field.replaceAll("_", " ")} to ${update.new}`}
        />
      ))}
    </section>
  );
}

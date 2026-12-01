import {
  ArrowCounterClockwise,
  Check,
  CheckCircle,
  ClipboardText,
  Question,
  Warning,
  X,
} from "@phosphor-icons/react";
import { type CheckResult, type VerifyResponse } from "../lib/api";
import { ProposedUpdateApproval } from "./ProposedUpdateApproval";

const checkLabels: Record<string, string> = {
  identity: "Identity",
  spec: "Specification",
  substitution: "Substitution",
  location: "Location",
  revision: "Revision",
  completeness: "Completeness",
  schedule_impact: "Schedule impact",
};

const reasonLabels: Record<string, string> = {
  linked: "Linked to the project record.",
  at_designed_location: "Located where the current drawing specifies.",
  ratings_match: "Visible ratings match the approved record.",
  no_identity: "The equipment identity could not be established.",
  uncited: "No supporting project citation was found.",
};

function CheckIcon({ result }: { result: CheckResult }) {
  if (result === "pass") return <Check aria-hidden="true" weight="bold" />;
  if (result === "fail") return <X aria-hidden="true" weight="bold" />;
  return <Question aria-hidden="true" weight="bold" />;
}

export function VerdictPanel({
  response,
  onRetake,
  onNewUnit,
}: {
  response: VerifyResponse;
  onRetake: () => void;
  onNewUnit: () => void;
}) {
  const { verdict } = response;
  const update = response.proposed_updates[0];

  const statusCopy = {
    confirmed: {
      title: "Confirmed",
      summary: "The photographed equipment matches the project records.",
      Icon: CheckCircle,
    },
    flagged: {
      title: "Flagged",
      summary: "A project rule failed. Review the check before moving this equipment.",
      Icon: Warning,
    },
    needs_human: {
      title: "Needs a human",
      summary: "Bankai cannot safely confirm this equipment from the available evidence.",
      Icon: Question,
    },
  }[verdict.status];
  const StatusIcon = statusCopy.Icon;

  return (
    <section className="verdict" aria-live="polite">
      <div className={`verdict-stamp verdict-stamp--${verdict.status}`}>
        <StatusIcon aria-hidden="true" weight="fill" />
        <div>
          <span>{statusCopy.title}</span>
          <strong>{verdict.subject_tag ?? "Unidentified equipment"}</strong>
        </div>
      </div>
      <p className="verdict-summary">{statusCopy.summary}</p>

      {verdict.retake_request ? (
        <div className="retake-callout">
          <Warning aria-hidden="true" weight="fill" />
          <div>
            <strong>Retake the {verdict.retake_request.region}</strong>
            <span>{verdict.retake_request.why}</span>
          </div>
          <button className="button button--dark" type="button" onClick={onRetake}>
            Open camera
          </button>
        </div>
      ) : null}

      <div className="check-list" aria-label="Verification checks">
        {verdict.checks.map((check) => (
          <details className="check-row" key={check.name}>
            <summary>
              <span className={`check-state check-state--${check.result}`}>
                <CheckIcon result={check.result} />
              </span>
              <span className="check-row__copy">
                <strong>{checkLabels[check.name] ?? check.name}</strong>
                <small>{reasonLabels[check.reason] ?? check.reason.replaceAll("_", " ")}</small>
              </span>
              <span className={`check-result check-result--${check.result}`}>{check.result}</span>
            </summary>
            <div className="citation-list">
              {check.citations.length ? (
                check.citations.map((citation) => (
                  <div className="citation" key={`${citation.kind}-${citation.ref}`}>
                    <ClipboardText aria-hidden="true" />
                    <div>
                      <strong>{citation.ref}</strong>
                      <span>{citation.quote ?? citation.kind.replaceAll("_", " ")}</span>
                    </div>
                  </div>
                ))
              ) : (
                <p>No citation was returned for this unknown check.</p>
              )}
            </div>
          </details>
        ))}
      </div>

      {update ? (
        <ProposedUpdateApproval
          update={update}
          title={`Mark ${verdict.subject_tag ?? "equipment"} ${update.new}`}
        />
      ) : null}

      <button className="button button--quiet" type="button" onClick={onNewUnit}>
        <ArrowCounterClockwise aria-hidden="true" weight="bold" />
        Verify another unit
      </button>
    </section>
  );
}

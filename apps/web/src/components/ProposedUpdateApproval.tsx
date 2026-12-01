import { CheckCircle } from "@phosphor-icons/react";
import { useMutation } from "@tanstack/react-query";
import { useId, useState } from "react";
import { approveUpdate, isReplayMode, type ProposedUpdate } from "../lib/api";

export function ProposedUpdateApproval({
  update,
  title,
}: {
  update: ProposedUpdate;
  title: string;
}) {
  const inputId = useId();
  const headingId = useId();
  const helpId = useId();
  const [roleId, setRoleId] = useState("");
  const [approved, setApproved] = useState(false);
  const roleIsValid = /^[A-Z]{2,5}-\d{1,4}$/.test(roleId);
  const approval = useMutation({
    mutationFn: () => approveUpdate(update.id, roleId),
    onSuccess: () => setApproved(true),
  });

  return (
    <section className="approval-panel" aria-labelledby={headingId}>
      <div className="approval-panel__heading">
        <div>
          <p>Proposed update</p>
          <h2 id={headingId}>{title}</h2>
        </div>
        <span>{Math.round(update.confidence * 100)}% confidence</span>
      </div>

      {approved ? (
        <div className="approval-success" role="status">
          <CheckCircle aria-hidden="true" weight="fill" />
          <div>
            <strong>Update approved</strong>
            <span>
              {isReplayMode
                ? "Replay completed without changing project records."
                : "Bankai confirmed the record change."}
            </span>
          </div>
        </div>
      ) : (
        <>
          <div className="field-group">
            <label htmlFor={inputId}>Approver role ID</label>
            <input
              id={inputId}
              autoCapitalize="characters"
              autoComplete="off"
              inputMode="text"
              maxLength={10}
              placeholder="SUPT-01"
              value={roleId}
              onChange={(event) => setRoleId(event.target.value.toUpperCase())}
              aria-describedby={helpId}
            />
            <small id={helpId}>Use a role ID, never a person's name.</small>
          </div>
          {approval.isError ? (
            <p className="inline-error" role="alert">
              {approval.error instanceof Error
                ? approval.error.message
                : "The update could not be approved. Try again."}
            </p>
          ) : null}
          <button
            className="button button--primary"
            type="button"
            disabled={!roleIsValid || approval.isPending}
            onClick={() => approval.mutate()}
          >
            {approval.isPending ? "Approving update..." : "Approve update"}
          </button>
        </>
      )}
    </section>
  );
}

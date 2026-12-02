import type { ProposedUpdate } from "@bankai/schemas";
import { useMutation } from "@tanstack/react-query";
import { ArrowRight, Check, X } from "lucide-react";
import { useState } from "react";
import { type Role, api } from "@/lib/api";
import { citeLabel, formatConf } from "@/lib/present";
import type { NoteView } from "@/lib/notes";
import { queryClient } from "@/lib/query";
import type { VerdictEntry } from "@/lib/verdicts";
import { cn } from "@/lib/utils";
import { RoleToggle } from "./role-toggle";
import { primary, secondary } from "./ui-button";

function source(u: ProposedUpdate): string | null {
  const audio = u.evidence.find((e) => e.kind === "audio_span");
  if (audio) return `said at ${citeLabel(audio)}`;
  if (u.evidence.some((e) => e.kind === "photo_region")) return "from your photo";
  return null;
}

export function UpdateCard({
  update,
  index,
  total,
}: {
  update: ProposedUpdate;
  index?: number;
  total?: number;
}) {
  const [role, setRole] = useState<Role>("SUPT-01");
  const [done, setDone] = useState<ProposedUpdate | null>(
    update.approval === "pending" ? null : update,
  );
  const decide = useMutation({
    mutationFn: (action: "approve" | "reject") =>
      (action === "approve" ? api.approve : api.reject)(update.id, role),
    onSuccess: (u) => {
      setDone(u);
      const swap = (list: ProposedUpdate[]) => list.map((p) => (p.id === u.id ? u : p));
      queryClient.setQueriesData<VerdictEntry>(
        { queryKey: ["verdict"] },
        (e) => e && { ...e, proposals: swap(e.proposals) },
      );
      queryClient.setQueriesData<NoteView>(
        { queryKey: ["note"] },
        (n) => n && { ...n, result: { ...n.result, updates: swap(n.result.updates) } },
      );
      void queryClient.invalidateQueries({ queryKey: ["status"] });
    },
  });
  const from = source(update);
  return (
    <section aria-label="Proposed update" className="rounded-card bg-surface p-[18px]">
      <div className="flex items-center justify-between text-xs">
        <span className="text-muted">
          Proposed update{index !== undefined && total ? ` ${index + 1} of ${total}` : ""}
        </span>
        <span className="font-mono text-faint">{formatConf(update.confidence)}</span>
      </div>
      <div className="mt-2 text-lg font-semibold tracking-[-0.01em]">
        <span className="font-mono">{citeLabel(update.target)}</span>{" "}
        {update.field.replaceAll("_", " ")}
      </div>
      <div className="mt-2 flex items-center gap-2.5 font-mono text-[13px]">
        <span className="text-faint line-through">{update.old || "none"}</span>
        <ArrowRight aria-hidden="true" className="size-3.5 text-faint" strokeWidth={1.8} />
        <span className="break-all">{update.new}</span>
        {from ? (
          <span className="ml-auto shrink-0 font-sans text-xs text-faint">{from}</span>
        ) : null}
      </div>
      {done ? (
        <p
          role="status"
          className={cn(
            "mt-3.5 flex items-center gap-2 text-[13px]",
            done.approval === "approved" ? "text-ink" : "text-muted",
          )}
        >
          {done.approval === "approved" ? (
            <Check className="size-4 text-pass" aria-hidden="true" />
          ) : (
            <X className="size-4" aria-hidden="true" />
          )}
          {done.approval === "approved" ? "Approved" : "Rejected"} by{" "}
          <span className="font-mono">{done.approved_by}</span>
        </p>
      ) : (
        <>
          <div className="mt-3.5">
            <RoleToggle value={role} onChange={setRole} />
          </div>
          {decide.isError ? (
            <p role="alert" className="mt-2 text-[13px] text-block">
              {decide.error.message}
            </p>
          ) : null}
          <div className="mt-3.5 flex gap-2">
            <button
              type="button"
              className={secondary}
              disabled={decide.isPending}
              onClick={() => decide.mutate("reject")}
            >
              Reject
            </button>
            <button
              type="button"
              className={primary}
              disabled={decide.isPending}
              onClick={() => decide.mutate("approve")}
            >
              Approve
            </button>
          </div>
        </>
      )}
    </section>
  );
}

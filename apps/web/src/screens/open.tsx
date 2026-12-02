import { useQuery } from "@tanstack/react-query";
import { ChevronRight } from "lucide-react";
import { Link } from "wouter";
import { IconTile } from "@/components/icon-tile";
import { Page, SectionLabel } from "@/components/page";
import { UpdateCard } from "@/components/update-card";
import { api } from "@/lib/api";
import { reasonText } from "@/lib/present";

export function OpenScreen() {
  const q = useQuery({ queryKey: ["status"], queryFn: api.status, refetchInterval: 10_000 });
  const items = q.data?.open_items ?? [];
  const updates = q.data?.pending_updates ?? [];
  return (
    <Page title="Open">
      {q.isError ? <p className="text-sm text-muted">{q.error.message}</p> : null}
      {q.data && !items.length && !updates.length ? (
        <p className="rounded-panel bg-surface px-4 py-4 text-sm text-muted">
          Nothing waiting. Flagged units and updates to approve show up here.
        </p>
      ) : null}
      {items.length ? (
        <ul className="overflow-hidden rounded-panel bg-surface">
          {items.map((i) => (
            <li
              key={i.verdict_id}
              className="relative [&+&]:before:absolute [&+&]:before:left-[70px] [&+&]:before:right-0 [&+&]:before:top-0 [&+&]:before:h-px [&+&]:before:bg-line"
            >
              <Link
                href={`/v/${i.verdict_id}`}
                className="press grid min-h-16 grid-cols-[40px_minmax(0,1fr)_auto] items-center gap-3.5 px-4 py-3 active:bg-well"
              >
                <IconTile tone={i.status === "flagged" ? "flag" : "human"} />
                <span className="min-w-0">
                  <span className={i.subject_tag ? "block font-mono text-base" : "block text-base"}>
                    {i.subject_tag ?? "Unknown unit"}
                  </span>
                  <span className="mt-0.5 block truncate text-[13px] text-muted">
                    {i.status === "flagged"
                      ? reasonText(i.reason)
                      : i.retake
                        ? "Needs a retake"
                        : "Needs a person"}
                  </span>
                </span>
                <ChevronRight className="size-3.5 text-faint" strokeWidth={2} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
      {updates.length ? <SectionLabel>To approve</SectionLabel> : null}
      {updates.map((u, i) => (
        <UpdateCard key={u.id} update={u} index={i} total={updates.length} />
      ))}
    </Page>
  );
}

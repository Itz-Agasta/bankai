import type { ProposedUpdate } from "@bankai/schemas";
import { useQuery } from "@tanstack/react-query";
import { ChevronLeft, Search } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useParams } from "wouter";
import { QueueGroup, QueueRow } from "@/components/desk/queue";
import { Inspector, VerdictPane } from "@/components/desk/verdict-pane";
import { UpdateCard } from "@/components/update-card";
import { useMedia } from "@/hooks/use-media";
import { useShortcuts } from "@/hooks/use-shortcuts";
import { type OpenItem, api } from "@/lib/api";
import { citeLabel, reasonText } from "@/lib/present";
import { cn } from "@/lib/utils";

type Item =
  | { kind: "verdict"; key: string; item: OpenItem }
  | { kind: "update"; key: string; item: ProposedUpdate };

export function DeskScreen() {
  const { id } = useParams<{ id?: string }>();
  const [, navigate] = useLocation();
  const [filter, setFilter] = useState("");
  const [updateId, setUpdateId] = useState<string | null>(null);
  const [inspect, setInspect] = useState<string | null>(null);
  const wide = useMedia("(min-width: 1280px)");
  useEffect(() => setInspect(null), [id]);
  const jump = useRef<HTMLInputElement>(null);
  const status = useQuery({ queryKey: ["status"], queryFn: api.status, refetchInterval: 5000 });
  const health = useQuery({ queryKey: ["health"], queryFn: api.health, staleTime: 60_000 });

  const { flagged, people, approvals, items } = useMemo(() => {
    const f = filter.trim().toLowerCase();
    const match = (s: string) => !f || s.toLowerCase().includes(f);
    const open = (status.data?.open_items ?? []).filter((i) =>
      match(`${i.subject_tag ?? "unknown"} ${i.reason}`),
    );
    const flagged = open.filter((i) => i.status === "flagged");
    const people = open.filter((i) => i.status === "needs_human");
    const approvals = (status.data?.pending_updates ?? []).filter((u) =>
      match(`${u.target.ref} ${u.field} ${u.new}`),
    );
    const items: Item[] = [
      ...[...flagged, ...people].map((i) => ({
        kind: "verdict" as const,
        key: i.verdict_id,
        item: i,
      })),
      ...approvals.map((u) => ({ kind: "update" as const, key: u.id, item: u })),
    ];
    return { flagged, people, approvals, items };
  }, [status.data, filter]);

  // Read the selected update from the live queue, so a decision made elsewhere drops it.
  const update = updateId
    ? (status.data?.pending_updates.find((u) => u.id === updateId) ?? null)
    : null;
  const current = update?.id ?? id;
  const detail = !!current;
  const showInspector = wide && !!inspect && !!id && !update;
  const select = (it: Item) => {
    setInspect(null);
    if (it.kind === "verdict") {
      setUpdateId(null);
      navigate(`/desk/${it.key}`);
    } else {
      setUpdateId(it.item.id);
      if (id) navigate("/desk");
    }
  };
  const at = items.findIndex((it) => it.key === current);
  const keys = useMemo(
    () => ({
      "/": () => jump.current?.focus(),
      j: () => items[at + 1] && select(items[at + 1]!),
      k: () => items[at - 1] && select(items[at - 1]!),
      Escape: () => {
        if (inspect) return setInspect(null);
        setFilter("");
        jump.current?.blur();
      },
    }),
    [items, at, inspect],
  );
  useShortcuts(keys);

  const verdictRow = (i: OpenItem) => (
    <QueueRow
      key={i.verdict_id}
      on={i.verdict_id === current}
      tone={i.status === "flagged" ? "flag" : "human"}
      title={i.subject_tag ?? "Unknown unit"}
      mono={!!i.subject_tag}
      sub={
        i.status === "flagged"
          ? reasonText(i.reason)
          : i.retake
            ? "Needs a retake"
            : "Needs a person"
      }
      onClick={() => select({ kind: "verdict", key: i.verdict_id, item: i })}
    />
  );

  return (
    <div
      className={cn(
        "grid h-dvh grid-cols-1 overflow-hidden md:grid-cols-[300px_minmax(0,1fr)]",
        wide && "xl:grid-cols-[300px_minmax(0,1fr)_auto]",
      )}
    >
      <aside
        aria-label="Queue"
        className={cn(
          "min-h-0 flex-col border-line md:flex md:border-r",
          detail ? "hidden" : "flex",
        )}
      >
        <div className="flex items-baseline gap-2 px-5 pb-3 pt-5">
          <span className="text-[15px] font-semibold tracking-[-0.01em]">Bankai</span>
          {health.data ? (
            <span className="font-mono text-[13px] text-faint">{health.data.project}</span>
          ) : null}
        </div>
        <label className="mx-3 mb-3 flex h-10 shrink-0 items-center gap-2 rounded-row bg-surface px-3 focus-within:ring-2 focus-within:ring-ink-2">
          <Search aria-hidden="true" className="size-4 text-faint" strokeWidth={1.8} />
          <span className="sr-only">Filter the queue</span>
          <input
            ref={jump}
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && items[0]) select(items[0]);
            }}
            placeholder="Filter by tag or field…"
            name="queue-filter"
            autoComplete="off"
            spellCheck={false}
            className="min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-faint"
          />
          <kbd className="hidden rounded-md bg-well px-1.5 font-mono text-[11px] text-muted md:block">
            /
          </kbd>
        </label>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 pb-4">
          {status.isError ? (
            <p className="px-2 text-sm text-muted">{status.error.message}</p>
          ) : null}
          <QueueGroup title="Flagged" count={flagged.length}>
            {flagged.map(verdictRow)}
          </QueueGroup>
          <QueueGroup title="Needs a person" count={people.length}>
            {people.map(verdictRow)}
          </QueueGroup>
          <QueueGroup title="To approve" count={approvals.length}>
            {approvals.map((u) => (
              <QueueRow
                key={u.id}
                on={u.id === current}
                tone="human"
                title={citeLabel(u.target)}
                mono
                sub={`${u.field.replaceAll("_", " ")}: ${u.new}`}
                onClick={() => select({ kind: "update", key: u.id, item: u })}
              />
            ))}
          </QueueGroup>
          {status.data && !items.length ? (
            <p className="px-2 py-3 text-sm text-muted">
              {filter ? `Nothing matches “${filter}”.` : "Nothing open."}
            </p>
          ) : null}
        </div>
        <p className="hidden shrink-0 border-t border-line px-5 py-3 text-xs text-faint md:block">
          <kbd className="font-mono">j</kbd> <kbd className="font-mono">k</kbd> move,{" "}
          <kbd className="font-mono">/</kbd> filter
        </p>
      </aside>
      <main
        className={cn(
          "min-h-0 overflow-y-auto overscroll-contain md:block",
          detail ? "block" : "hidden",
        )}
      >
        <div className="mx-auto max-w-[760px] px-4 pb-16 pt-4 md:px-8 md:pt-10 xl:max-w-none xl:px-10">
          <button
            type="button"
            onClick={() => {
              setUpdateId(null);
              navigate("/desk");
            }}
            className="press mb-2 flex h-10 items-center gap-1 rounded-full bg-surface pl-2 pr-3.5 text-sm md:hidden"
          >
            <ChevronLeft className="size-[18px]" strokeWidth={2} aria-hidden="true" />
            Queue
          </button>
          {update ? (
            <UpdateCard key={update.id} update={update} />
          ) : id ? (
            <VerdictPane key={id} id={id} wide={wide} inspect={inspect} onInspect={setInspect} />
          ) : (
            <p className="mt-10 text-sm text-muted">Pick an item from the queue.</p>
          )}
        </div>
      </main>
      {wide ? (
        <aside
          aria-label="Evidence"
          aria-hidden={!showInspector}
          className={cn(
            "h-dvh overflow-hidden border-l border-line bg-canvas",
            showInspector ? "w-[440px]" : "w-0 border-l-0",
          )}
        >
          {showInspector && id ? (
            <Inspector id={id} name={inspect!} onClose={() => setInspect(null)} />
          ) : null}
        </aside>
      ) : null}
    </div>
  );
}

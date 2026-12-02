import type { ProposedUpdate } from "@bankai/schemas";
import { useQuery } from "@tanstack/react-query";
import { ChevronLeft, Search, X } from "lucide-react";
import { type ReactNode, useMemo, useRef, useState } from "react";
import { useLocation, useParams } from "wouter";
import { CheckRows, sortedChecks } from "@/components/check-rows";
import { CheckEvidence } from "@/components/check-sheet";
import { IconTile } from "@/components/icon-tile";
import { PhotoBox } from "@/components/photo-box";
import { UpdateCard } from "@/components/update-card";
import { VerdictHero } from "@/components/verdict-hero";
import { useMedia } from "@/hooks/use-media";
import { useShortcuts } from "@/hooks/use-shortcuts";
import { type OpenItem, api } from "@/lib/api";
import { checkView, citeLabel, reasonText, type Tone } from "@/lib/present";
import { firstPhoto } from "@/lib/region";
import { cn } from "@/lib/utils";
import { useVerdict } from "@/lib/verdicts";

type Item =
  | { kind: "verdict"; key: string; item: OpenItem }
  | { kind: "update"; key: string; item: ProposedUpdate };

function VerdictPane({
  id,
  wide,
  inspect,
  onInspect,
}: {
  id: string;
  wide: boolean;
  inspect: string | null;
  onInspect: (name: string | null) => void;
}) {
  const q = useVerdict(id);
  const [inline, setInline] = useState<string | null | undefined>(undefined);
  if (q.isPending) return <div className="h-64 animate-pulse rounded-card bg-surface" />;
  if (q.isError) return <p className="text-sm text-muted">{q.error.message}</p>;
  const v = q.data.verdict;
  const photo = firstPhoto(v);
  const first = sortedChecks(v)[0];
  // Narrow: the first failing or unjudged check starts expanded inline. Wide: nothing opens until asked.
  const inlineActive =
    inline === undefined ? (first && first.result !== "pass" ? first.name : null) : inline;
  const active = wide ? inspect : inlineActive;
  return (
    <div className="flex flex-col gap-3">
      <h1 className="mb-1 text-[34px] font-semibold leading-[1.1] tracking-[-0.025em]">
        {v.subject_tag ?? "Unknown unit"}
      </h1>
      <VerdictHero
        verdict={v}
        aside={photo ? <PhotoBox photo={photo} className="h-full min-h-32" /> : undefined}
      />
      <h2 className="mx-1 mt-4 text-[15px] font-medium text-ink-2">Checks</h2>
      <CheckRows
        verdict={v}
        active={active ?? undefined}
        onOpen={(c) =>
          wide
            ? onInspect(inspect === c.name ? null : c.name)
            : setInline(inlineActive === c.name ? null : c.name)
        }
        expanded={wide ? undefined : (c) => <CheckEvidence check={c} />}
        stagger={false}
      />
      {q.data.proposals.map((u) => (
        <UpdateCard key={u.id} update={u} />
      ))}
      <p className="mt-2 px-1 text-xs text-faint">Same result Amber gets over MCP.</p>
    </div>
  );
}

function Inspector({ id, name, onClose }: { id: string; name: string; onClose: () => void }) {
  const c = useVerdict(id).data?.verdict.checks.find((k) => k.name === name);
  if (!c) return null;
  const v = checkView(c);
  return (
    <div key={name} className="inspect-in flex h-full w-[440px] flex-col">
      <div className="flex shrink-0 items-center gap-3 border-b border-line px-5 py-4">
        <IconTile tone={v.tone} size="sm" />
        <div className="min-w-0 flex-1">
          <div className="text-base font-semibold">{v.label}</div>
          <div className="truncate text-[13px] text-muted">
            {v.tone === "unknown" ? "Not judged" : reasonText(c.reason)}
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close evidence"
          className="press flex size-9 items-center justify-center rounded-full bg-well text-muted hover:text-ink"
        >
          <X className="size-4" strokeWidth={2} />
        </button>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5">
        <CheckEvidence check={c} />
      </div>
    </div>
  );
}

function Group({ title, count, children }: { title: string; count: number; children: ReactNode }) {
  if (!count) return null;
  return (
    <section className="mt-4 first:mt-0">
      <h2 className="mb-1.5 flex items-baseline justify-between px-2 text-[13px] font-medium text-ink-2">
        {title}
        <span className="font-mono text-xs text-faint">{count}</span>
      </h2>
      <div className="flex flex-col gap-0.5">{children}</div>
    </section>
  );
}

function Row({
  on,
  tone,
  title,
  mono,
  sub,
  onClick,
}: {
  on: boolean;
  tone: Tone;
  title: string;
  mono: boolean;
  sub: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={on ? "true" : undefined}
      className={cn(
        "press grid w-full grid-cols-[32px_minmax(0,1fr)] items-center gap-3 rounded-row px-2 py-2 text-left hover:bg-well",
        on && "bg-surface shadow-[0_1px_2px_rgb(0_0_0/0.08)] hover:bg-surface",
      )}
    >
      <IconTile tone={tone} size="sm" />
      <span className="min-w-0">
        <span className={cn("block truncate text-sm", mono && "font-mono")}>{title}</span>
        <span className="block truncate text-xs text-muted">{sub}</span>
      </span>
    </button>
  );
}

export function DeskScreen() {
  const { id } = useParams<{ id?: string }>();
  const [, navigate] = useLocation();
  const [filter, setFilter] = useState("");
  const [update, setUpdate] = useState<ProposedUpdate | null>(null);
  const [inspect, setInspect] = useState<string | null>(null);
  const wide = useMedia("(min-width: 1280px)");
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

  const current = update?.id ?? id;
  const detail = !!current;
  const showInspector = wide && !!inspect && !!id && !update;
  const select = (it: Item) => {
    setInspect(null);
    if (it.kind === "verdict") {
      setUpdate(null);
      navigate(`/desk/${it.key}`);
    } else setUpdate(it.item);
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
    <Row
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
          <Group title="Flagged" count={flagged.length}>
            {flagged.map(verdictRow)}
          </Group>
          <Group title="Needs a person" count={people.length}>
            {people.map(verdictRow)}
          </Group>
          <Group title="To approve" count={approvals.length}>
            {approvals.map((u) => (
              <Row
                key={u.id}
                on={u.id === current}
                tone="human"
                title={citeLabel(u.target)}
                mono
                sub={`${u.field.replaceAll("_", " ")}: ${u.new}`}
                onClick={() => select({ kind: "update", key: u.id, item: u })}
              />
            ))}
          </Group>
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
              setUpdate(null);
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

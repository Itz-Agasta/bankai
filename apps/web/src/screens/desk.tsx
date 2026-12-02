import type { ProposedUpdate } from "@bankai/schemas";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useRef, useState } from "react";
import { useLocation, useParams } from "wouter";
import { CheckDetail } from "@/components/check-sheet";
import { CheckRows, sortedChecks } from "@/components/check-rows";
import { IconTile } from "@/components/icon-tile";
import { PhotoBox } from "@/components/photo-box";
import { UpdateCard } from "@/components/update-card";
import { VerdictHero } from "@/components/verdict-hero";
import { useShortcuts } from "@/hooks/use-shortcuts";
import { type OpenItem, api } from "@/lib/api";
import { citeLabel, reasonText } from "@/lib/present";
import { firstPhoto } from "@/lib/region";
import { cn } from "@/lib/utils";
import { useVerdict } from "@/lib/verdicts";

type Item =
  | { kind: "verdict"; key: string; item: OpenItem }
  | { kind: "update"; key: string; item: ProposedUpdate };

function VerdictPane({
  id,
  check,
  onCheck,
}: {
  id: string;
  check: string | null;
  onCheck: (n: string) => void;
}) {
  const q = useVerdict(id);
  if (q.isPending) return <div className="h-64 animate-pulse rounded-card bg-surface" />;
  if (q.isError) return <p className="text-sm text-muted">{q.error.message}</p>;
  const v = q.data.verdict;
  const photo = firstPhoto(v);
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
      <CheckRows verdict={v} onOpen={(c) => onCheck(c.name)} active={check ?? undefined} />
      {q.data.proposals.map((u) => (
        <UpdateCard key={u.id} update={u} />
      ))}
      <p className="mt-2 px-1 text-xs text-faint">Same result Amber gets over MCP.</p>
    </div>
  );
}

function EvidencePane({ id, check }: { id: string; check: string | null }) {
  const v = useVerdict(id).data?.verdict;
  if (!v) return null;
  const c = v.checks.find((k) => k.name === check) ?? sortedChecks(v)[0];
  return c ? <CheckDetail check={c} /> : null;
}

export function DeskScreen() {
  const { id } = useParams<{ id?: string }>();
  const [, navigate] = useLocation();
  const [filter, setFilter] = useState("");
  const [check, setCheck] = useState<string | null>(null);
  const [update, setUpdate] = useState<ProposedUpdate | null>(null);
  const jump = useRef<HTMLInputElement>(null);
  const status = useQuery({ queryKey: ["status"], queryFn: api.status, refetchInterval: 5000 });
  const health = useQuery({ queryKey: ["health"], queryFn: api.health, staleTime: 60_000 });

  const items = useMemo<Item[]>(() => {
    const f = filter.trim().toLowerCase();
    const match = (s: string) => !f || s.toLowerCase().includes(f);
    return [
      ...(status.data?.open_items ?? [])
        .filter((i) => match(`${i.subject_tag ?? ""} ${i.reason}`))
        .map((i) => ({ kind: "verdict" as const, key: i.verdict_id, item: i })),
      ...(status.data?.pending_updates ?? [])
        .filter((u) => match(`${u.target.ref} ${u.field} ${u.new}`))
        .map((u) => ({ kind: "update" as const, key: u.id, item: u })),
    ];
  }, [status.data, filter]);

  const open = (it: Item) => {
    setCheck(null);
    if (it.kind === "verdict") {
      setUpdate(null);
      navigate(`/desk/${it.key}`);
    } else setUpdate(it.item);
  };
  const at = items.findIndex((it) => it.key === (update?.id ?? id));
  const keys = useMemo(
    () => ({
      "/": () => jump.current?.focus(),
      j: () =>
        items[Math.min(items.length - 1, at + 1)] &&
        open(items[Math.min(items.length - 1, at + 1)]!),
      k: () => items[Math.max(0, at - 1)] && open(items[Math.max(0, at - 1)]!),
      Escape: () => {
        setFilter("");
        jump.current?.blur();
      },
    }),
    [items, at],
  );
  useShortcuts(keys);

  return (
    <div className="mx-auto flex min-h-dvh max-w-[1400px] flex-col">
      <header className="flex h-14 items-center gap-4 px-6">
        <span className="text-[15px] font-semibold tracking-[-0.01em]">Bankai</span>
        {health.data ? (
          <span className="font-mono text-[13px] text-faint">{health.data.project}</span>
        ) : null}
        <label className="ml-auto flex h-9 w-72 items-center gap-2 rounded-full bg-surface px-3.5 focus-within:ring-2 focus-within:ring-ink-2">
          <span className="sr-only">Jump to tag or citation</span>
          <input
            ref={jump}
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && items[0]) open(items[0]);
            }}
            placeholder="Jump to tag or citation"
            className="min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-faint"
          />
          <kbd className="rounded-md bg-well px-1.5 font-mono text-[11px] text-muted">/</kbd>
        </label>
      </header>
      <div className="flex min-h-0 flex-1 flex-wrap gap-6 px-6 pb-8">
        <nav
          aria-label="Open items"
          className="flex-[1_1_260px] lg:sticky lg:top-4 lg:max-w-[280px] lg:self-start"
        >
          <h2 className="mx-1 mb-2 mt-2 text-[15px] font-medium text-ink-2">Open</h2>
          <div className="overflow-hidden rounded-panel bg-surface">
            {status.isError ? (
              <p className="px-4 py-3 text-sm text-muted">{status.error.message}</p>
            ) : null}
            {items.map((it) => {
              const on = it.key === (update?.id ?? id);
              const isV = it.kind === "verdict";
              return (
                <button
                  key={it.key}
                  type="button"
                  onClick={() => open(it)}
                  aria-current={on ? "true" : undefined}
                  className={cn(
                    "press grid w-full grid-cols-[32px_minmax(0,1fr)] items-center gap-3 px-3 py-2.5 text-left hover:bg-well",
                    on && "bg-well",
                  )}
                >
                  <IconTile
                    tone={isV && it.item.status === "flagged" ? "flag" : "human"}
                    size="sm"
                  />
                  <span className="min-w-0">
                    <span className="block truncate font-mono text-sm">
                      {isV ? (it.item.subject_tag ?? "Unknown unit") : citeLabel(it.item.target)}
                    </span>
                    <span className="block truncate text-xs text-muted">
                      {isV
                        ? it.item.status === "flagged"
                          ? reasonText(it.item.reason)
                          : "Needs a person"
                        : `Approve ${it.item.field.replaceAll("_", " ")}`}
                    </span>
                  </span>
                </button>
              );
            })}
            {status.data && !items.length ? (
              <p className="px-4 py-3 text-sm text-muted">Nothing open.</p>
            ) : null}
          </div>
          <p className="mt-3 px-1 text-xs text-faint">
            <kbd className="font-mono">j</kbd> / <kbd className="font-mono">k</kbd> to move,{" "}
            <kbd className="font-mono">/</kbd> to jump
          </p>
        </nav>
        <main className="min-w-0 max-w-[720px] flex-[999_1_520px]">
          {update ? (
            <UpdateCard update={update} />
          ) : id ? (
            <VerdictPane id={id} check={check} onCheck={setCheck} />
          ) : (
            <p className="mt-10 text-sm text-muted">Pick an item on the left.</p>
          )}
        </main>
        <aside
          aria-label="Evidence"
          className="flex-[1_1_340px] lg:sticky lg:top-4 lg:max-h-[calc(100dvh-32px)] lg:max-w-[400px] lg:self-start lg:overflow-y-auto lg:pt-[58px]"
        >
          {id && !update ? <EvidencePane id={id} check={check} /> : null}
        </aside>
      </div>
    </div>
  );
}

import type { Citation, ProposedUpdate, Verdict } from "@bankai/schemas";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useRef, useState } from "react";
import { useLocation, useParams } from "wouter";
import { ConnectionBadge } from "@/components/connection-badge";
import { EvidencePanel } from "@/components/evidence";
import { secondary } from "@/components/ui-button";
import { UpdateCard } from "@/components/update-card";
import { useShortcuts } from "@/hooks/use-shortcuts";
import { type OpenItem, api } from "@/lib/api";
import { citeLabel, leadCitation } from "@/lib/present";
import { cn } from "@/lib/utils";
import { useVerdict } from "@/lib/verdicts";
import { VerdictBody } from "./verdict";

type Item =
  | { kind: "verdict"; key: string; item: OpenItem }
  | { kind: "update"; key: string; item: ProposedUpdate };

function defaultCite(v: Verdict): Citation | null {
  const fail = v.checks.find((c) => c.result === "fail") ?? v.checks[0];
  return fail ? leadCitation(fail) : null;
}

function VerdictPane({
  id,
  cite,
  onCite,
}: {
  id: string;
  cite: Citation | null;
  onCite: (c: Citation) => void;
}) {
  const q = useVerdict(id);
  const [copied, setCopied] = useState(false);
  if (q.isPending) return <div className="h-64 animate-pulse rounded-panel bg-surface" />;
  if (q.isError) return <p className="text-sm text-muted">{q.error.message}</p>;
  const active = cite ? `${cite.kind}:${cite.ref}` : undefined;
  return (
    <div className="flex flex-col gap-5">
      <VerdictBody verdict={q.data.verdict} onCite={onCite} active={active} />
      {q.data.proposals.map((u) => (
        <UpdateCard key={u.id} update={u} />
      ))}
      <div className="flex items-center gap-2">
        <button
          type="button"
          className={cn(secondary, "h-[38px] flex-none text-[13px]")}
          onClick={() => {
            void navigator.clipboard.writeText(JSON.stringify(q.data.verdict, null, 2));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          }}
        >
          {copied ? "Copied" : "Copy JSON"}
        </button>
        <span className="ml-auto text-xs text-faint">Same result Amber gets over MCP</span>
      </div>
    </div>
  );
}

export function DeskScreen() {
  const { id } = useParams<{ id?: string }>();
  const [, navigate] = useLocation();
  const [filter, setFilter] = useState("");
  const [cite, setCite] = useState<Citation | null>(null);
  const [update, setUpdate] = useState<ProposedUpdate | null>(null);
  const jump = useRef<HTMLInputElement>(null);
  const status = useQuery({ queryKey: ["status"], queryFn: api.status, refetchInterval: 5000 });
  const selected = useVerdict(id ?? "");
  const shownCite = cite ?? (id && selected.data ? defaultCite(selected.data.verdict) : null);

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
    setCite(null);
    if (it.kind === "verdict") {
      setUpdate(null);
      navigate(`/desk/${it.key}`);
    } else setUpdate(it.item);
  };
  const at = items.findIndex((it) => it.key === (update?.id ?? id));
  const move = (d: number) => {
    const next = items[Math.min(items.length - 1, Math.max(0, at + d))];
    if (next) open(next);
  };
  const keys = useMemo(
    () => ({
      "/": () => jump.current?.focus(),
      j: () => move(1),
      k: () => move(-1),
      Escape: () => {
        setFilter("");
        jump.current?.blur();
      },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [items, at],
  );
  useShortcuts(keys);

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="flex h-[52px] flex-wrap items-center gap-4 border-b border-line px-5">
        <span className="text-sm font-semibold">Bankai</span>
        <span className="font-mono text-[13px] text-faint">desk</span>
        <label className="ml-auto flex h-8 min-w-[240px] items-center gap-2 rounded-lg border border-line-strong bg-surface px-2.5 focus-within:border-ink-2">
          <span className="sr-only">Jump to tag or citation</span>
          <input
            ref={jump}
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && items[0]) open(items[0]);
            }}
            placeholder="Jump to tag or citation"
            className="flex-1 bg-transparent text-[13px] text-ink-2 outline-none placeholder:text-faint"
          />
          <kbd className="rounded border border-line-strong px-1.5 font-mono text-[11px] text-muted">
            /
          </kbd>
        </label>
        <ConnectionBadge />
      </header>
      <div className="flex min-h-0 flex-1 flex-wrap">
        <nav
          aria-label="Open items"
          className="flex-[1_1_240px] border-line p-2.5 lg:max-w-[280px] lg:border-r"
        >
          <div className="px-3 pb-2 pt-1 text-xs text-faint">Open items</div>
          {status.isError ? (
            <p className="px-3 text-[13px] text-muted">{status.error.message}</p>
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
                  "grid w-full grid-cols-[10px_minmax(0,1fr)] items-center gap-x-2.5 rounded-lg px-3 py-2 text-left text-[13px] text-ink-2 hover:bg-white/[0.04]",
                  on && "bg-white/[0.06] text-ink",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "size-[7px] rounded-full",
                    !isV
                      ? "bg-ink"
                      : it.item.status === "flagged"
                        ? "bg-flag"
                        : "bg-muted ring-1 ring-muted ring-offset-2 ring-offset-canvas",
                  )}
                />
                <span className="truncate font-mono">
                  {isV ? (it.item.subject_tag ?? "Unknown unit") : citeLabel(it.item.target)}
                </span>
                <span className="col-start-2 truncate text-xs text-faint">
                  {isV
                    ? it.item.status === "flagged"
                      ? "flagged"
                      : "needs a person"
                    : "to approve"}
                </span>
              </button>
            );
          })}
          {status.data && !items.length ? (
            <p className="px-3 py-2 text-[13px] text-muted">
              Nothing open. Check a unit from the phone.
            </p>
          ) : null}
          <p className="mt-4 px-3 text-[11px] text-faint">
            <kbd className="font-mono">j</kbd> <kbd className="font-mono">k</kbd> to move,{" "}
            <kbd className="font-mono">/</kbd> to jump
          </p>
        </nav>
        <main className="min-w-0 flex-[999_1_560px] px-8 py-7">
          {update ? (
            <UpdateCard update={update} />
          ) : id ? (
            <VerdictPane id={id} cite={shownCite} onCite={setCite} />
          ) : (
            <p className="text-sm text-muted">Pick an item on the left.</p>
          )}
        </main>
        <aside
          aria-label="Evidence"
          className="flex-[1_1_340px] border-line p-5 lg:max-w-[400px] lg:border-l"
        >
          {shownCite && !update ? (
            <EvidencePanel citation={shownCite} />
          ) : (
            <p className="text-[13px] text-faint">Tap a citation to see the record.</p>
          )}
        </aside>
      </div>
    </div>
  );
}

import { useQuery } from "@tanstack/react-query";
import { ListChecks, Mic, ScanLine, ShieldCheck } from "lucide-react";
import { Link, useLocation } from "wouter";
import { api } from "@/lib/api";
import { cn } from "@/lib/utils";

const TABS = [
  { href: "/walk", label: "Walk", icon: ScanLine, match: (p: string) => p === "/walk" },
  {
    href: "/capture",
    label: "Check",
    icon: ShieldCheck,
    match: (p: string) => p.startsWith("/capture") || p.startsWith("/v/"),
  },
  { href: "/notes", label: "Notes", icon: Mic, match: (p: string) => p.startsWith("/notes") },
  { href: "/open", label: "Open", icon: ListChecks, match: (p: string) => p.startsWith("/open") },
];

export function TabBar() {
  const [path] = useLocation();
  const status = useQuery({ queryKey: ["status"], queryFn: api.status, refetchInterval: 10_000 });
  const open = (status.data?.open_items.length ?? 0) + (status.data?.pending_updates.length ?? 0);
  return (
    <nav
      aria-label="Main"
      className="dark glass fixed inset-x-5 bottom-[calc(env(safe-area-inset-bottom,0px)+16px)] z-40 mx-auto flex h-[62px] max-w-[400px] items-center rounded-full border border-line bg-[rgb(28_29_33/0.82)] px-2 backdrop-blur-xl"
    >
      {TABS.map((t) => {
        const on = t.match(path);
        const Icon = t.icon;
        return (
          <Link
            key={t.href}
            href={t.href}
            aria-current={on ? "page" : undefined}
            className={cn(
              "press relative flex h-full flex-1 flex-col items-center justify-center gap-0.5 text-[10px] font-medium",
              on ? "text-ink" : "text-muted",
            )}
          >
            {on ? (
              <span
                aria-hidden="true"
                className="absolute inset-x-1 inset-y-2 rounded-full bg-well"
              />
            ) : null}
            <Icon
              className="relative size-[21px]"
              strokeWidth={on ? 2.1 : 1.7}
              aria-hidden="true"
            />
            <span className="relative">{t.label}</span>
            {t.href === "/open" && open > 0 ? (
              <span className="absolute right-[calc(50%-20px)] top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-ink px-1 text-[10px] font-semibold text-on-ink">
                {open}
              </span>
            ) : null}
          </Link>
        );
      })}
    </nav>
  );
}

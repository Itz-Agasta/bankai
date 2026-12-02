import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { cn } from "@/lib/utils";

export function ConnectionBadge({ className }: { className?: string }) {
  const health = useQuery({ queryKey: ["health"], queryFn: api.health, refetchInterval: 15_000 });
  const state = health.isError
    ? { label: "Offline", dot: "bg-faint" }
    : health.data && (health.data.demo || health.data.replay)
      ? { label: "Replay", dot: "bg-ink" }
      : health.data
        ? { label: "Live", dot: "bg-pass" }
        : { label: "Connecting", dot: "bg-faint" };
  return (
    <span
      role="status"
      className={cn("inline-flex items-center gap-1.5 text-xs text-muted", className)}
    >
      <span aria-hidden="true" className={cn("size-1.5 rounded-full", state.dot)} />
      {state.label}
    </span>
  );
}

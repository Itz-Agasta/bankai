import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

/** Silent when live. Speaks up only when something is off. */
export function StatusBanner() {
  const health = useQuery({ queryKey: ["health"], queryFn: api.health, refetchInterval: 15_000 });
  const text = health.isError
    ? "Offline. Checks will fail until Bankai is reachable."
    : health.data && (health.data.demo || health.data.replay)
      ? "Replay mode. Answers come from recorded runs."
      : null;
  if (!text) return null;
  return (
    <div
      role="status"
      className="dark fixed inset-x-0 top-0 z-50 bg-raised px-4 pb-2 pt-[calc(env(safe-area-inset-top,0px)+8px)] text-center text-[13px] text-ink-2"
    >
      {text}
    </div>
  );
}

import { CloudCheck, CloudSlash } from "@phosphor-icons/react";
import { useNetworkStatus } from "../hooks/useNetworkStatus";
import { isReplayMode } from "../lib/api";

export function ConnectionBadge() {
  const online = useNetworkStatus();
  const label = !online ? "Offline" : isReplayMode ? "Replay mode" : "Bankai connected";
  const Icon = online ? CloudCheck : CloudSlash;

  return (
    <span className={`connection-badge ${online ? "" : "connection-badge--offline"}`} role="status">
      <Icon aria-hidden="true" weight="bold" />
      {label}
    </span>
  );
}

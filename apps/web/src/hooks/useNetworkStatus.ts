import { useEffect, useState } from "react";
import { checkApiHealth, isReplayMode } from "../lib/api";

export function useNetworkStatus(): boolean {
  const [online, setOnline] = useState(() => isReplayMode || navigator.onLine);

  useEffect(() => {
    let active = true;
    const refresh = async () => {
      const reachable = await checkApiHealth();
      if (active) setOnline(reachable);
    };
    const onOnline = () => void refresh();
    const onOffline = () => setOnline(false);
    void refresh();
    const interval = window.setInterval(refresh, 30_000);
    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);
    return () => {
      active = false;
      window.clearInterval(interval);
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
    };
  }, []);

  return online;
}

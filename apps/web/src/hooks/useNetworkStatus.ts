import { useEffect, useState } from "react";
import { checkApiHealth, isReplayMode } from "../lib/api";

export function useNetworkStatus(): boolean {
  const [online, setOnline] = useState(() => isReplayMode || navigator.onLine);

  useEffect(() => {
    let active = true;
    let latestCheck = 0;
    const refresh = async () => {
      const check = ++latestCheck;
      const reachable = await checkApiHealth();
      if (active && check === latestCheck) setOnline(reachable);
    };
    const onOnline = () => void refresh();
    const onOffline = () => {
      latestCheck += 1;
      setOnline(false);
    };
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

import { useEffect, useRef } from "react";
import { useLocation } from "wouter";

let inApp = 0;

/** True once the user has moved between screens inside the app, so history.back() stays in the app. */
export const hasInAppHistory = () => inApp > 0;

export function useTrackNavigation() {
  const [path] = useLocation();
  const first = useRef(true);
  useEffect(() => {
    if (first.current) first.current = false;
    else inApp++;
  }, [path]);
}

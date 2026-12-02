import { useCallback, useState } from "react";

const KEY = "bankai.location";

export function useSiteLocation(): [string | null, (l: string) => void] {
  const [loc, setLoc] = useState<string | null>(() => sessionStorage.getItem(KEY));
  const set = useCallback((l: string) => {
    sessionStorage.setItem(KEY, l);
    setLoc(l);
  }, []);
  return [loc, set];
}

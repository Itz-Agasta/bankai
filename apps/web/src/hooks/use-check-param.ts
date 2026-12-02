import { useLocation, useSearch } from "wouter";

// Close with history.back() only when this session pushed the entry; a deep link replaces instead.
let openedHere = false;

export function useCheckParam(): [string | null, (name: string | null) => void] {
  const search = useSearch();
  const [path, navigate] = useLocation();
  const name = new URLSearchParams(search).get("check");
  const set = (n: string | null) => {
    if (n) {
      openedHere = true;
      navigate(`${path}?check=${encodeURIComponent(n)}`);
    } else if (openedHere) {
      openedHere = false;
      history.back();
    } else navigate(path, { replace: true });
  };
  return [name, set];
}

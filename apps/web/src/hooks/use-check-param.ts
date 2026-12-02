import { useLocation, useSearch } from "wouter";

export function useCheckParam(): [string | null, (name: string | null) => void] {
  const search = useSearch();
  const [path, navigate] = useLocation();
  const name = new URLSearchParams(search).get("check");
  const set = (n: string | null) => {
    if (n) navigate(`${path}?check=${encodeURIComponent(n)}`);
    else history.back();
  };
  return [name, set];
}

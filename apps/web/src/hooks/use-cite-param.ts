import type { Citation } from "@bankai/schemas";
import { CitationKind } from "@bankai/schemas";
import { useLocation, useSearch } from "wouter";

export function useCiteParam(): [
  Citation | null,
  (c: Citation | null) => void,
  string | undefined,
] {
  const search = useSearch();
  const [path, navigate] = useLocation();
  const raw = new URLSearchParams(search).get("cite") ?? undefined;
  let cite: Citation | null = null;
  if (raw) {
    const i = raw.indexOf(":");
    const kind = CitationKind.safeParse(raw.slice(0, i));
    if (kind.success) cite = { kind: kind.data, ref: raw.slice(i + 1) };
  }
  const set = (c: Citation | null) => {
    if (c) navigate(`${path}?${new URLSearchParams({ cite: `${c.kind}:${c.ref}` })}`);
    else history.back();
  };
  return [cite, set, raw];
}

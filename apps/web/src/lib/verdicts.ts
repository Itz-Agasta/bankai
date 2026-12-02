import type { ProposedUpdate, Verdict, VerifyResult } from "@bankai/schemas";
import { useQuery } from "@tanstack/react-query";
import { api } from "./api";
import { queryClient } from "./query";

export interface VerdictEntry {
  verdict: Verdict;
  proposals: ProposedUpdate[];
}

const key = (id: string) => ["verdict", id] as const;

export function seedVerdict(r: VerifyResult): string {
  queryClient.setQueryData<VerdictEntry>(key(r.verdict.id), {
    verdict: r.verdict,
    proposals: r.proposed_updates,
  });
  return r.verdict.id;
}

export function useVerdict(id: string) {
  return useQuery({
    queryKey: key(id),
    queryFn: async (): Promise<VerdictEntry> => {
      const e = await api.explain(id);
      if (!e.verdict) throw new Error(`${id} is not a photo check`);
      return { verdict: e.verdict, proposals: [] };
    },
    staleTime: Infinity,
  });
}

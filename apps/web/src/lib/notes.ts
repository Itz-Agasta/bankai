import type { NoteResult, NoteRun } from "@bankai/schemas";
import { useQuery } from "@tanstack/react-query";
import { api } from "./api";
import { queryClient } from "./query";

export type NoteView = Pick<NoteRun, "result"> & Partial<Pick<NoteRun, "transcript" | "dropped">>;
export type NoteSlot = { run: NoteRun } | { error: string };

export const seedNote = (run: NoteRun) =>
  queryClient.setQueryData<NoteView>(["note", run.result.id], run);
export const linkNote = (verdictId: string, slot: NoteSlot) =>
  queryClient.setQueryData(["note-for", verdictId], slot);

export function useNote(id: string) {
  return useQuery<NoteView>({
    queryKey: ["note", id],
    queryFn: async () => {
      const e = await api.explain(id);
      if (!e.note) throw new Error(`${id} is not a voice note`);
      return { result: e.note as NoteResult };
    },
    staleTime: Infinity,
  });
}

export function useLinkedNote(verdictId: string) {
  // Filled by walk mode via linkNote; nothing to fetch, so the query just reads the cache.
  return useQuery<NoteSlot | null>({
    queryKey: ["note-for", verdictId],
    queryFn: () => null,
    enabled: false,
    staleTime: Infinity,
  });
}

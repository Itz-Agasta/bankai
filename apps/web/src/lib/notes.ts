import type { NoteRun } from "@bankai/schemas";
import { useQuery } from "@tanstack/react-query";
import { queryClient } from "./query";

export type NoteSlot = { run: NoteRun } | { error: string };

export const seedNote = (run: NoteRun) => queryClient.setQueryData(["note", run.result.id], run);
export const linkNote = (verdictId: string, slot: NoteSlot) =>
  queryClient.setQueryData(["note-for", verdictId], slot);

export function useNote(id: string) {
  return useQuery<NoteRun>({ queryKey: ["note", id], enabled: false, staleTime: Infinity });
}

export function useLinkedNote(verdictId: string) {
  return useQuery<NoteSlot>({
    queryKey: ["note-for", verdictId],
    enabled: false,
    staleTime: Infinity,
  });
}

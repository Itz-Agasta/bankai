import {
  Citation,
  NoteResult,
  NoteRun,
  ProposedUpdate,
  Verdict,
  VerifyResult,
  type Citation as CitationT,
} from "@bankai/schemas";
import { z } from "zod";

const BASE = (import.meta.env?.VITE_BANKAI_API_URL ?? "").replace(/\/$/, "");

export const ROLES = ["SUPT-01", "PM-01"] as const;
export type Role = (typeof ROLES)[number];

export class ApiError extends Error {
  constructor(
    readonly code: string,
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

const Health = z.object({
  ok: z.boolean(),
  version: z.string(),
  demo: z.boolean(),
  replay: z.boolean(),
  project: z.string(),
});

const Project = z.object({
  name: z.string(),
  locations: z.array(z.string()),
  tags: z.array(z.string()),
});

const OpenItem = z.object({
  verdict_id: z.string(),
  subject_tag: z.nullable(z.string()),
  status: z.enum(["flagged", "needs_human"]),
  reason: z.string(),
  retake: z.boolean(),
  since: z.string(),
});
export type OpenItem = z.infer<typeof OpenItem>;

const Status = z.object({
  open_items: z.array(OpenItem),
  pending_updates: z.array(ProposedUpdate),
});

const Explain = z.object({
  kind: z.enum(["verdict", "update", "note"]),
  verdict: Verdict.optional(),
  note: NoteResult.optional(),
  update: ProposedUpdate.optional(),
});

const Evidence = z.object({ citation: Citation, record: z.unknown() });

const ErrorBody = z.object({ error: z.object({ code: z.string(), message: z.string() }) });

const UNAVAILABLE = "Bankai can't check right now. Try again or ask the site lead.";

async function call<S extends z.ZodType>(
  path: string,
  schema: S,
  init?: RequestInit,
): Promise<z.infer<S>> {
  let res: Response;
  try {
    res = await fetch(`${BASE}${path}`, init);
  } catch {
    throw new ApiError("NETWORK", 0, "Can't reach Bankai. Check your connection.");
  }
  const text = await res.text();
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    body = undefined;
  }
  if (!res.ok) {
    const err = ErrorBody.safeParse(body);
    if (!err.success)
      throw new ApiError(`HTTP_${res.status}`, res.status, `Bankai returned ${res.status}.`);
    const { code, message } = err.data.error;
    throw new ApiError(code, res.status, code === "PERCEPTION_UNAVAILABLE" ? UNAVAILABLE : message);
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success)
    throw new ApiError("BAD_RESPONSE", res.status, "Bankai sent an unexpected response.");
  return parsed.data;
}

function form(fields: Record<string, Blob | string | undefined>, files: [string, Blob][] = []) {
  const f = new FormData();
  for (const [k, v] of Object.entries(fields)) if (v !== undefined) f.append(k, v);
  for (const [k, v] of files) f.append(k, v, v instanceof File ? v.name : k);
  return f;
}

function decide(id: string, action: "approve" | "reject", by: Role) {
  return call(`/api/updates/${encodeURIComponent(id)}/${action}`, ProposedUpdate, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ approved_by: by }),
  });
}

export const api = {
  health: () => call("/api/health", Health),
  project: () => call("/api/project", Project),
  status: () => call("/api/status", Status),
  explain: (id: string) => call(`/api/explain/${encodeURIComponent(id)}`, Explain),
  evidence: (c: CitationT) =>
    call(`/api/evidence?${new URLSearchParams({ kind: c.kind, ref: c.ref })}`, Evidence),
  verify: (photos: Blob[], location?: string, components?: string[]) =>
    call("/api/verify", VerifyResult, {
      method: "POST",
      body: form(
        { location, components: components?.join(",") },
        photos.map((p) => ["photos", p]),
      ),
    }),
  note: (audio: Blob) =>
    call("/api/notes", NoteRun, { method: "POST", body: form({}, [["audio", audio]]) }),
  approve: (id: string, by: Role) => decide(id, "approve", by),
  reject: (id: string, by: Role) => decide(id, "reject", by),
};

export function uploadUrl(file: string): string {
  return `${BASE}/api/uploads/${encodeURIComponent(file)}`;
}

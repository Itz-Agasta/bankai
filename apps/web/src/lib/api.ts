export type CheckResult = "pass" | "fail" | "unknown";
type VerdictStatus = "confirmed" | "flagged" | "needs_human";

interface Citation {
  kind: string;
  ref: string;
  quote?: string;
}

interface VerdictCheck {
  name: string;
  result: CheckResult;
  reason: string;
  citations: Citation[];
  range?: { low: number; likely: number; high: number; unit: "days" } | null;
}

interface NoteRunResponse {
  result: {
    id: string;
    status: VerdictStatus;
    claims: SiteNoteResponse["claims"];
    updates: ProposedUpdate[];
  };
  transcript: Array<{ text: string }>;
}

export interface ProposedUpdate {
  id: string;
  field: string;
  old: string;
  new: string;
  confidence: number;
  approval: "pending" | "approved" | "rejected";
}

export interface VerifyResponse {
  verdict: {
    id: string;
    subject_tag: string | null;
    status: VerdictStatus;
    checks: VerdictCheck[];
    confidence: number;
    retake_request: { region: string; why: string } | null;
    candidates: string[];
    latency_ms: number;
  };
  proposed_updates: ProposedUpdate[];
}

export interface SiteNoteResponse {
  id: string;
  status: VerdictStatus;
  transcript: string;
  claims: Array<{
    id: string;
    type: "status" | "date_change" | "issue" | "decision" | "action_item";
    text: string;
    confidence: number;
  }>;
  updates: ProposedUpdate[];
}

export interface VerifyInput {
  photos: File[];
  location: string;
}

const API_URL = import.meta.env.VITE_BANKAI_API_URL?.replace(/\/$/, "");
export const isReplayMode = !API_URL;

const wait = (milliseconds: number) =>
  new Promise<void>((resolve) => window.setTimeout(resolve, milliseconds));

async function request<T>(path: string, init: RequestInit): Promise<T> {
  if (!API_URL) throw new Error("Bankai API URL is not configured.");
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 45_000);
  try {
    const response = await fetch(`${API_URL}${path}`, {
      ...init,
      signal: controller.signal,
    });
    if (!response.ok) {
      const body = await response.text().catch(() => "");
      let message = body;
      try {
        const parsed = JSON.parse(body) as { error?: { message?: unknown } };
        if (typeof parsed.error?.message === "string") message = parsed.error.message;
      } catch {
        // Plain-text error responses are valid fallbacks.
      }
      throw new Error(message || `Bankai returned ${response.status}.`);
    }
    return (await response.json()) as T;
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      throw new Error("Bankai took too long to respond. Try again on a stronger connection.");
    }
    throw error;
  } finally {
    window.clearTimeout(timeout);
  }
}

export async function checkApiHealth(): Promise<boolean> {
  if (isReplayMode) return true;
  if (!navigator.onLine) return false;
  try {
    const response = await fetch(`${API_URL}/api/health`, {
      signal: AbortSignal.timeout(5_000),
    });
    return response.ok;
  } catch {
    return false;
  }
}

function mockVerify(location: string): VerifyResponse {
  const place = location || "PAD-B";
  const citation = (kind: string, ref: string, quote: string): Citation => ({
    kind,
    ref,
    quote,
  });
  return {
    verdict: {
      id: "replay-verdict-gen-3",
      subject_tag: "GEN-3",
      status: "confirmed",
      confidence: 0.94,
      candidates: [],
      latency_ms: 1840,
      retake_request: null,
      checks: [
        {
          name: "identity",
          result: "pass",
          reason: "The tag and model match GEN-3.",
          citations: [citation("po_line", "PO-1042 line 14", "GEN-3, Cummins C2000D6")],
        },
        {
          name: "spec",
          result: "pass",
          reason: "The visible ratings match the approved records.",
          citations: [citation("submittal", "SUB-07", "Cummins C2000D6, approved")],
        },
        {
          name: "location",
          result: "pass",
          reason: `The current drawing places GEN-3 at ${place}.`,
          citations: [citation("drawing", "E-201 rev C", `GEN-3 at ${place}`)],
        },
        {
          name: "revision",
          result: "pass",
          reason: "The location is based on the current drawing revision.",
          citations: [citation("drawing", "E-201 rev C", "Current revision")],
        },
      ],
    },
    proposed_updates: [
      {
        id: "upd_replay-verdict-gen-3_1",
        field: "install_status",
        old: "",
        new: `installed at ${place}`,
        confidence: 0.94,
        approval: "pending",
      },
    ],
  };
}

export async function verifyEquipment(input: VerifyInput): Promise<VerifyResponse> {
  if (isReplayMode) {
    await wait(1500);
    return mockVerify(input.location);
  }
  const body = new FormData();
  input.photos.forEach((photo) => body.append("photos", photo));
  if (input.location) body.append("location", input.location);
  return request<VerifyResponse>("/api/verify", { method: "POST", body });
}

export async function processSiteNote(audio: Blob): Promise<SiteNoteResponse> {
  if (isReplayMode) {
    await wait(1200);
    return {
      id: "replay-note-1",
      status: "confirmed",
      transcript: "GEN-3 was set at PAD-B. The controls cabinet is in place.",
      claims: [
        {
          id: "claim-1",
          type: "status",
          text: "GEN-3 was set at PAD-B.",
          confidence: 0.93,
        },
        {
          id: "claim-2",
          type: "status",
          text: "The controls cabinet is in place.",
          confidence: 0.9,
        },
      ],
      updates: [],
    };
  }
  const body = new FormData();
  body.append("audio", audio, "site-note.webm");
  const run = await request<NoteRunResponse>("/api/notes", {
    method: "POST",
    body,
  });
  return {
    id: run.result.id,
    status: run.result.status,
    transcript: run.transcript.map((word) => word.text).join(" "),
    claims: run.result.claims,
    updates: run.result.updates,
  };
}

export async function approveUpdate(updateId: string, approvedBy: string): Promise<void> {
  if (isReplayMode) {
    await wait(650);
    return;
  }
  await request<unknown>(`/api/updates/${encodeURIComponent(updateId)}/approve`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ approved_by: approvedBy }),
  });
}

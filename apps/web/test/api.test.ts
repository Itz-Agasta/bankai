import { afterEach, describe, expect, test } from "bun:test";
import { ApiError, api } from "../src/lib/api";
import { verifyResult } from "./fixtures";

const realFetch = globalThis.fetch;
let lastInit: RequestInit | undefined;

function respond(body: unknown, status = 200, text = false) {
  globalThis.fetch = (async (_url: string, init?: RequestInit) => {
    lastInit = init;
    return new Response(text ? String(body) : JSON.stringify(body), { status });
  }) as typeof fetch;
}

afterEach(() => {
  globalThis.fetch = realFetch;
  lastInit = undefined;
});

async function failure(p: Promise<unknown>): Promise<ApiError> {
  try {
    await p;
  } catch (e) {
    if (e instanceof ApiError) return e;
    throw e;
  }
  throw new Error("expected ApiError");
}

describe("api", () => {
  test("parses a verify response with VerifyResult", async () => {
    respond(verifyResult());
    const r = await api.verify([new Blob(["x"])], "PAD-B");
    expect(r.verdict.subject_tag).toBe("GEN-3");
  });

  test("verify sends observed components as one comma list", async () => {
    respond(verifyResult());
    await api.verify([new Blob(["x"])], "UPS-RM-B", ["ups module", "bypass panel"]);
    expect((lastInit!.body as FormData).get("components")).toBe("ups module,bypass panel");
  });

  test("maps error body to ApiError", async () => {
    respond({ error: { code: "PERCEPTION_UNAVAILABLE", message: "x" } }, 503);
    const e = await failure(api.verify([new Blob(["x"])]));
    expect(e.code).toBe("PERCEPTION_UNAVAILABLE");
    expect(e.status).toBe(503);
    expect(e.message).toBe("Bankai can't check right now. Try again or ask the site lead.");
  });

  test("keeps unknown codes", async () => {
    respond({ error: { code: "INTERNAL", message: "boom" } }, 500);
    const e = await failure(api.status());
    expect(e.code).toBe("INTERNAL");
    expect(e.message).toBe("boom");
  });

  test("plain text error", async () => {
    respond("too big", 413, true);
    const e = await failure(api.verify([new Blob(["x"])]));
    expect(e.code).toBe("HTTP_413");
    expect(e.message).toBe("Bankai returned 413.");
  });

  test("schema drift throws", async () => {
    respond({ verdict: {} });
    const e = await failure(api.verify([new Blob(["x"])]));
    expect(e.code).toBe("BAD_RESPONSE");
  });

  test("NOT_FOUND evidence", async () => {
    respond({ error: { code: "NOT_FOUND", message: "no drawing E-9@revA" } }, 404);
    const e = await failure(api.evidence({ kind: "drawing", ref: "E-9@revA" }));
    expect(e.code).toBe("NOT_FOUND");
  });

  test("approve sends role", async () => {
    respond({
      id: "u1",
      target: { kind: "schedule_activity", ref: "A10" },
      field: "status",
      old: "",
      new: "done",
      evidence: [],
      confidence: 0.9,
      approval: "approved",
      approved_by: "SUPT-01",
      at: "2026-12-03T00:00:00Z",
    });
    await api.approve("u1", "SUPT-01");
    expect(lastInit?.body).toBe('{"approved_by":"SUPT-01"}');
  });
});

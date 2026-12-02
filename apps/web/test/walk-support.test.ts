import { expect, test } from "bun:test";
import { canUseWalkMode } from "../src/lib/walk-support";

const ok = { isSecureContext: true, hasMediaDevices: true, hasMediaRecorder: true };

test("supported", () => {
  expect(canUseWalkMode(ok)).toEqual({ ok: true });
});

test("needs https", () => {
  expect(canUseWalkMode({ ...ok, isSecureContext: false })).toEqual({
    ok: false,
    reason: "Camera needs HTTPS. Use photos instead.",
  });
});

test("needs a camera", () => {
  expect(canUseWalkMode({ ...ok, hasMediaDevices: false })).toEqual({
    ok: false,
    reason: "This browser can't open the camera. Use photos instead.",
  });
});

test("needs MediaRecorder", () => {
  expect(canUseWalkMode({ ...ok, hasMediaRecorder: false })).toEqual({
    ok: false,
    reason: "This browser can't record audio. Use photos instead.",
  });
});

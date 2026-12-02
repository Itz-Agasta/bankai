export function canUseWalkMode(env: {
  isSecureContext: boolean;
  hasMediaDevices: boolean;
  hasMediaRecorder: boolean;
}): { ok: true } | { ok: false; reason: string } {
  if (!env.isSecureContext) return { ok: false, reason: "Camera needs HTTPS. Use photos instead." };
  if (!env.hasMediaDevices)
    return { ok: false, reason: "This browser can't open the camera. Use photos instead." };
  if (!env.hasMediaRecorder)
    return { ok: false, reason: "This browser can't record audio. Use photos instead." };
  return { ok: true };
}

export function browserWalkSupport() {
  return canUseWalkMode({
    isSecureContext: window.isSecureContext,
    hasMediaDevices: !!navigator.mediaDevices?.getUserMedia,
    hasMediaRecorder: typeof MediaRecorder !== "undefined",
  });
}

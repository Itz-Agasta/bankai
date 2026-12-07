export const repository = "https://github.com/Itz-Agasta/bankai";
export const evalUrl = `${repository}/blob/main/EVAL_REPORT.md`;
export const appUrl = "https://bankai-app.vyse.site";
export const captureUrl = `${appUrl}/capture`;
export const videoUrl = "https://www.youtube.com/watch?v=EsohyGyXmjw";
export const mcpCommand = "claude mcp add --transport http bankai https://bankai-api.vyse.site/mcp";

export const navigation = [
  ["Product", "product"],
  ["Watch a check", "walkthrough"],
  ["With Amber", "amber"],
  ["Results", "results"],
] as const;

export const mcpTools = [
  "verify_equipment",
  "check_delivery",
  "process_site_note",
  "explain",
  "apply_update",
] as const;

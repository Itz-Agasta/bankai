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

// Kaya's tools as listed on usekaya.ai/products, plus Foreman (delay risk, coming into Amber).
export type Tool = { name: string; role: string; line: string; see?: boolean };

export const tools: Tool[] = [
  {
    name: "Supply Chain",
    role: "Track",
    line: "Materials, risks and progress, factory to shipping.",
  },
  { name: "OFCI", role: "Track", line: "Owner-furnished equipment workflows." },
  { name: "Last Mile", role: "Deliver", line: "From supplier confirmation to site arrival." },
  { name: "Atlas", role: "Deliver", line: "Data center build guide. Brought to the pad." },
  { name: "Voice Agent", role: "Chase", line: "Calls suppliers so the team doesn't have to." },
  { name: "Foreman", role: "Predict", line: "Delay-cascade risk, coming into Amber." },
  {
    name: "Bankai",
    role: "See",
    line: "Right unit, right pad, every part. Every claim cited.",
    see: true,
  },
];

export const mcpTools = [
  "verify_equipment",
  "check_delivery",
  "process_site_note",
  "explain",
  "apply_update",
] as const;

// Calls Amber makes to Bankai in the hero, from Project Alpha's eval cases.
export type Call = { tool: string; args: string; status: string; detail: string };

export const bankaiCalls: Call[] = [
  {
    tool: "verify_equipment",
    args: 'tag "GEN-1", location "PAD-A"',
    status: "flagged",
    detail: "wrong pad · E-201 rev C",
  },
  {
    tool: "verify_equipment",
    args: 'tag "GEN-3", location "PAD-D"',
    status: "flagged",
    detail: "rejected substitute · SUB-91",
  },
  {
    tool: "process_site_note",
    args: 'note "n012"',
    status: "confirmed",
    detail: "UPS-3 battery cabinet missing",
  },
  {
    tool: "check_delivery",
    args: 'tag "UPS-3"',
    status: "flagged",
    detail: "battery cabinet short · PO-1002 L2",
  },
];

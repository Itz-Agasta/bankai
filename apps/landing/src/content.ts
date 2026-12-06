export const repository = "https://github.com/Itz-Agasta/bankai";
export const docsUrl = `${repository}/blob/main/docs/web-api.md`;
export const benchmarkUrl = `${repository}/blob/main/EVAL_REPORT.md`;
export const appUrl = "https://bankai-app.vyse.site";
export const startUrl = `${appUrl}/capture`;
export const notesUrl = `${appUrl}/notes`;
export const n8nDocs =
  "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest/";

export const navigation = [
  ["Features", "features-overview"],
  ["Use cases", "use-cases"],
  ["How It Works", "how-it-works"],
] as const;

export const footerNavigation = [
  ...navigation,
  ["Testimonials", "testimonials"],
  ["Pricing", "pricing"],
] as const;

export const verifyCommand = `curl http://localhost:8787/api/verify \\
  -F 'photos=@gen1-nameplate.jpg' \\
  -F 'location=PAD-A'`;

export const useCases = [
  {
    id: "install",
    label: "Installation",
    title: "The right generator. The wrong pad.",
    description:
      "GEN-1 is standing on PAD-A, where the superseded drawing put it. The current drawing puts it on PAD-B. Bankai flags both the location and the revision.",
    points: [
      "Observed location · PAD-A",
      "Current drawing · E-201 rev C",
      "Install readiness · Blocked",
    ],
    file: "verify.sh",
    code: verifyCommand,
    result: "flagged · location, revision, schedule impact",
    href: startUrl,
    action: "Try a sample unit",
  },
  {
    id: "delivery",
    label: "Delivery",
    title: "The UPS arrived. A cabinet didn’t.",
    description:
      "The delivery includes the UPS module and bypass panel. Bankai compares the observed components with the project records and calls out the missing battery cabinet.",
    points: ["Unit · UPS-3", "Observed · UPS module and bypass panel", "Missing · Battery cabinet"],
    file: "delivery-check.sh",
    code: `curl http://localhost:8787/api/verify \\
  -F 'photos=@ups3-nameplate.jpg' \\
  -F 'location=UPS-RM-B' \\
  -F 'components=ups module,bypass panel'`,
    result: "flagged · completeness",
    href: startUrl,
    action: "Try a sample unit",
  },
  {
    id: "notes",
    label: "Site notes",
    title: "A spoken observation becomes an issue.",
    description:
      "A field engineer calls out a missing battery cabinet. Bankai links the claim to UPS-3 and the spoken words, then proposes a record update for review.",
    points: ["Unit · UPS-3", "Claim · Battery cabinet missing", "Evidence · Timestamped audio"],
    file: "site-note.sh",
    code: `curl http://localhost:8787/api/notes \\
  -F 'audio=@n012-ups3-battery-missing.wav'`,
    result: "issue · proposed update",
    href: notesUrl,
    action: "Try a sample note",
  },
] as const;

export const results = [
  ["97.1%", "Verdict accuracy", "34 held-out scenarios across real and synthetic photo cases."],
  [
    "76.5%",
    "Coverage",
    "Share of held-out cases Bankai answered. Every answer it gave in that run matched the key.",
  ],
  [
    "92.9%",
    "Real-photo verdict accuracy",
    "14 held-out real-photo cases. Bankai answered 50% of those cases.",
  ],
  ["16.3 s", "Median time per case", "Cold run with an empty cache and live model calls."],
  [
    "89.7%",
    "Voice claim precision",
    "Measured on 30 synthetic site notes. Claim recall was 76.5%.",
  ],
] as const;

export const faqs = [
  [
    "How does Kaya’s Amber agent use Bankai?",
    "Amber can call Bankai over MCP. The five tools verify equipment, check deliveries, process site notes, explain results and apply an approved update.",
  ],
  [
    "Can I call Bankai from n8n?",
    "Yes. An n8n HTTP Request node can send multipart photos or audio to the Bankai API. Branch on the returned verdict and keep record updates behind a human approval step.",
  ],
  [
    "What project records does Bankai need?",
    "Bankai reads structured CSV and JSON exports for equipment, purchase orders, approved submittals, drawing registers, schedules and deliveries.",
  ],
  [
    "What happens if Bankai can’t read the nameplate?",
    "It can ask for a specific retake or return Needs a human. Checks with insufficient evidence stay unknown.",
  ],
  [
    "Who approves changes?",
    "A person reviews the evidence and approves or rejects the proposed update. Bankai records the decision using a role ID.",
  ],
  [
    "What can I try in the public demo?",
    "Choose a sample photo or voice note in the Project Alpha demo. Project Alpha is a synthetic data center project.",
  ],
] as const;

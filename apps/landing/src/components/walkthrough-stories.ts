import type { composition } from "./walkthrough-lottie";

export type WalkthroughStory = {
  id: string;
  label: string;
  summary: string;
  source: string;
  tone: "warning" | "success";
  scenes: readonly { label: string; title: string; description: string }[];
  annotations: readonly {
    text: string;
    x: number;
    y: number;
    showFrom?: number;
    hideAt?: number;
  }[];
  load: () => Promise<{ frames: readonly number[]; animationData: ReturnType<typeof composition> }>;
};

export const walkthroughStories: WalkthroughStory[] = [
  {
    id: "generator",
    label: "Check placement",
    summary:
      "Bankai reads the GEN-1 nameplate and matches it to the project record. GEN-1 was observed on PAD-A. Drawing E-201 revision C specifies PAD-B, so Bankai flags the mismatch and blocks installation.",
    source: "E-201 rev C",
    tone: "warning",
    annotations: [
      { text: "PAD-A / Observed", x: 27, y: 82 },
      { text: "E-201 rev C", x: 72.5, y: 13, showFrom: 1 },
      { text: "PAD-B / Required", x: 72.5, y: 82, showFrom: 2 },
    ],
    scenes: [
      {
        label: "Capture",
        title: "Read GEN-1 on site",
        description: "Bankai reads the generator’s nameplate. The field report places it on PAD-A.",
      },
      {
        label: "Match",
        title: "Find the project record",
        description: "Bankai matches GEN-1 to its equipment record and checks the current drawing.",
      },
      {
        label: "Compare",
        title: "Check the two locations",
        description: "The crew reported PAD-A. Drawing E-201 rev C calls for PAD-B.",
      },
      {
        label: "Verdict",
        title: "Installation blocked",
        description: "GEN-1 was observed on PAD-A. The current drawing calls for PAD-B.",
      },
    ],
    load: async () => {
      const { makeVerificationAnimation, verificationFrames } =
        await import("./verification-animation");
      const { match, compare, verdict } = verificationFrames;
      return { frames: [match, compare, verdict], animationData: makeVerificationAnimation() };
    },
  },
  {
    id: "delivery",
    label: "Check a delivery",
    summary:
      "A UPS module and bypass panel reach the loading dock. Bankai reconciles delivery ticket DT-106 against PO-1002 line 2 and flags the missing battery cabinet.",
    source: "DT-106 / PO-1002 · L2",
    tone: "warning",
    annotations: [
      { text: "Loading dock", x: 25, y: 82 },
      { text: "PO-1002 · L2", x: 74.5, y: 7, showFrom: 1 },
      { text: "Equipment received", x: 55, y: 82, showFrom: 2 },
      { text: "Cabinet missing", x: 78, y: 89, showFrom: 3 },
    ],
    scenes: [
      {
        label: "Unload",
        title: "A UPS arrives at the dock",
        description: "The crew records what came off the truck.",
      },
      {
        label: "Open PO",
        title: "Read the purchase order",
        description: "The order calls for a UPS module, bypass panel, and battery cabinet.",
      },
      {
        label: "Reconcile",
        title: "Match the received equipment",
        description: "Bankai matches the UPS module and bypass panel to the purchase order.",
      },
      {
        label: "Flag",
        title: "Partial shipment",
        description:
          "The UPS module and bypass panel arrived. The required battery cabinet is still missing.",
      },
    ],
    load: async () => {
      const { makeDeliveryAnimation } = await import("./field-story-animations");
      return { frames: [88, 151, 194], animationData: makeDeliveryAnimation() };
    },
  },
  {
    id: "voice",
    label: "Review a voice note",
    summary:
      "Bankai turns a site-walk voice note into a timestamped claim and proposes a project update. A reviewer approves the proposal before Bankai writes the update and logs the decision.",
    source: "Timestamped note and approval log",
    tone: "success",
    annotations: [
      { text: "Site-walk note", x: 19, y: 68 },
      { text: "Timestamped claim", x: 48, y: 68, showFrom: 1 },
      { text: "Review required", x: 81, y: 68, showFrom: 2, hideAt: 3 },
      { text: "Audit log", x: 86, y: 80, showFrom: 3 },
    ],
    scenes: [
      {
        label: "Record",
        title: "Capture a site-walk note",
        description: "A crew member reports an equipment delay in their own words.",
      },
      {
        label: "Extract",
        title: "Keep the original evidence",
        description:
          "Bankai extracts the reported delay and links it to the timestamp in the note.",
      },
      {
        label: "Propose",
        title: "Send the change for review",
        description:
          "Bankai proposes a record update. The project record waits for a person’s decision.",
      },
      {
        label: "Approve",
        title: "A reviewer approves the update",
        description: "Bankai writes the approved change and records the decision in the audit log.",
      },
    ],
    load: async () => {
      const { makeVoiceAnimation } = await import("./field-story-animations");
      return { frames: [63, 142, 193], animationData: makeVoiceAnimation() };
    },
  },
  {
    id: "retake",
    label: "Get a retake",
    summary:
      "Glare makes a rating plate unreadable. Bankai flags insufficient evidence and asks the crew to retake the photo straight on with the full plate in frame.",
    source: "Field photo · rating plate",
    tone: "warning",
    annotations: [
      { text: "Glare across the plate", x: 50, y: 81, hideAt: 2 },
      { text: "Straight on · full plate in frame", x: 50, y: 81, showFrom: 2 },
    ],
    scenes: [
      {
        label: "Inspect",
        title: "Read the rating plate",
        description: "The first field image catches a reflection across the plate.",
      },
      {
        label: "Flag",
        title: "The evidence is unreadable",
        description:
          "Bankai can’t verify the ratings from this image and flags the evidence for follow-up.",
      },
      {
        label: "Retake",
        title: "Ask for a straight-on photo",
        description: "Move out of the glare and keep the entire rating plate in frame.",
      },
    ],
    load: async () => {
      const { makeRetakeAnimation } = await import("./field-story-animations");
      return { frames: [86, 171], animationData: makeRetakeAnimation() };
    },
  },
];

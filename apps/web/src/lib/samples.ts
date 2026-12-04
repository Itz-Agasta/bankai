/**
 * Sample inputs for people who are not standing at a data center: copies of eval scenarios and
 * voice notes, served from `public/samples`. The files are byte-identical to `eval/`, so they hit
 * the server's replay cache. They are inputs only; every answer still comes from the server.
 */
export type SampleUnit = {
  scenario: string;
  tag: string;
  location: string;
  shows: string;
  /** Slot order: nameplate, whole unit, painted tag; null leaves a slot empty. */
  photos: (string | null)[];
  components?: string[];
};

export type SampleNote = { file: string; said: string; shows: string };

export const SAMPLE_UNITS: SampleUnit[] = [
  {
    scenario: "s005-ups3-rm-b",
    tag: "UPS-3",
    location: "UPS-RM-B",
    shows: "Matches the record",
    photos: ["syn-gpt-ups3-plate.jpg", "syn-gpt-ups3-whole.jpg", null],
  },
  {
    scenario: "s042-gen3-caterpillar",
    tag: "GEN-3",
    location: "PAD-D",
    shows: "A model nobody approved",
    photos: ["syn-gpt-gen3-plate.jpg", "syn-gpt-gen3-whole.jpg", null],
  },
  {
    scenario: "s018-gen1-pad-a",
    tag: "GEN-1",
    location: "PAD-A",
    shows: "Set by an old drawing",
    photos: ["syn-gpt-gen1-plate.jpg", "syn-gpt-gen1-whole.jpg", null],
  },
  {
    scenario: "s026-gen5-433v",
    tag: "GEN-5",
    location: "GEN-YARD-2",
    shows: "Wrong voltage",
    photos: ["syn-nb-gen5-plate.jpg", "syn-nb-gen5-whole.jpg", null],
  },
  {
    scenario: "s055-gen5-glare",
    tag: "GEN-5",
    location: "GEN-YARD-2",
    shows: "Glare on the plate",
    photos: ["syn-nb-gen5-plate-hard.jpg", null, null],
  },
  {
    scenario: "s014-ups3-rm-c",
    tag: "UPS-3",
    location: "UPS-RM-C",
    shows: "Wrong room",
    photos: ["syn-gpt-ups3-plate-angle.jpg", "syn-gpt-ups3-whole.jpg", null],
  },
  {
    scenario: "s038-ups3-no-battery",
    tag: "UPS-3",
    location: "UPS-RM-B",
    shows: "Battery cabinet missing",
    photos: ["syn-gpt-ups3-plate.jpg", "syn-gpt-ups3-whole.jpg", null],
    components: ["ups module", "bypass panel"],
  },
  {
    scenario: "s061-bonn-tg2",
    tag: "GE plate",
    location: "GEN-YARD-4",
    shows: "Not in this project",
    photos: ["bonn-tg2-plate.jpg", null, null],
  },
];

export const SAMPLE_NOTES: SampleNote[] = [
  {
    file: "n005-gen4-delivered.wav",
    said: "Gen four was delivered to gen yard one this morning. The driver logged it as D R V fourteen.",
    shows: "A delivery to approve",
  },
  {
    file: "n012-ups3-battery-missing.wav",
    said: "The battery cabinet for ups three is missing.",
    shows: "An issue to approve",
  },
  {
    file: "n021-gen1-old-pad-a.wav",
    said: "Gen one is set on pad A, matching the old layout.",
    shows: "Flagged: set by an old drawing",
  },
  {
    file: "n025-gen99-set.wav",
    said: "Gen ninety nine is set on pad B. The controls cabinet is missing.",
    shows: "A unit that isn't in the project",
  },
];

export const sampleUrl = (file: string) => `${import.meta.env.BASE_URL}samples/${file}`;

/** Fetch a sample as a File, untouched, so its bytes match the recorded run. */
export async function sampleFile(file: string): Promise<File> {
  const res = await fetch(sampleUrl(file));
  if (!res.ok) throw new Error("This sample couldn't be loaded. Try again.");
  const blob = await res.blob();
  return new File([blob], file, { type: blob.type });
}

import { useMutation } from "@tanstack/react-query";
import { Box, Plus, ScanText, Tag } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useLocation, useSearch } from "wouter";
import { AddPhotoSheet } from "@/components/capture/add-photo-sheet";
import { PhotoSlot, RemoveButton } from "@/components/capture/photo-slot";
import { LocationPicker } from "@/components/location-picker";
import { Page, SectionLabel } from "@/components/page";
import { primary } from "@/components/ui-button";
import { useElapsed } from "@/hooks/use-elapsed";
import { useSiteLocation } from "@/hooks/use-location";
import { api } from "@/lib/api";
import { preparePhoto } from "@/lib/image";
import { seedVerdict } from "@/lib/verdicts";

const MAX = 6;
const ic = "size-5";
// The order the engine reads best: the plate carries the identity, the rest backs it up.
const SLOTS = [
  {
    label: "Nameplate",
    hint: "Straight on, no glare, the whole plate in frame.",
    icon: <ScanText className={ic} strokeWidth={1.8} aria-hidden="true" />,
  },
  {
    label: "Whole unit",
    hint: "Step back so the whole unit and its surroundings fit.",
    icon: <Box className={ic} strokeWidth={1.8} aria-hidden="true" />,
  },
  {
    label: "Painted tag",
    hint: "The stencilled tag on the unit or its pad, readable.",
    icon: <Tag className={ic} strokeWidth={1.8} aria-hidden="true" />,
  },
];

type Target = number | "extra";

export function CaptureScreen() {
  const params = new URLSearchParams(useSearch());
  const retake = params.get("retake");
  const reason = params.get("reason");
  const [, navigate] = useLocation();
  const [location, setLocation] = useSiteLocation();
  const [slots, setSlots] = useState<(File | null)[]>([null, null, null]);
  const [extras, setExtras] = useState<File[]>([]);
  const [target, setTarget] = useState<Target | null>(null);

  const photos = useMemo(
    () => [...slots.filter((f): f is File => !!f), ...extras],
    [slots, extras],
  );
  const urls = useMemo(() => new Map(photos.map((p) => [p, URL.createObjectURL(p)])), [photos]);
  useEffect(() => () => urls.forEach((u) => URL.revokeObjectURL(u)), [urls]);

  // The tapped slot gets the first photo; anything else picked at once goes to unlabelled extras,
  // so a label never claims more than the user chose.
  const capacity = MAX - photos.length + (typeof target === "number" && slots[target] ? 1 : 0);
  const add = (files: File[]) => {
    const room = capacity;
    const picked = files.slice(0, room);
    if (typeof target === "number" && picked[0]) {
      const first = picked.shift()!;
      setSlots((cur) => cur.map((f, i) => (i === target ? first : f)));
    }
    if (picked.length) setExtras((cur) => [...cur, ...picked]);
  };

  const verify = useMutation({
    mutationFn: async () => {
      // One at a time: six full-size phone photos decoded together can run a phone out of memory.
      const prepared: Blob[] = [];
      for (const p of photos) prepared.push(await preparePhoto(p));
      return api.verify(prepared, location ?? undefined);
    },
    onSuccess: (r) => {
      navigator.vibrate?.(10);
      navigate(`/v/${seedVerdict(r)}`);
    },
  });
  const elapsed = useElapsed(verify.isPending);
  const n = photos.length;

  return (
    <Page
      title={retake ? `Retake the ${retake}` : "Check a unit"}
      footer={
        <button
          type="button"
          className={primary}
          disabled={!n || verify.isPending}
          onClick={() => verify.mutate()}
        >
          {verify.isPending
            ? `Checking… ${elapsed}s`
            : n
              ? `Check ${n} photo${n > 1 ? "s" : ""}`
              : "Add a photo to check"}
        </button>
      }
    >
      {reason ? (
        <p className="rounded-panel bg-surface px-4 py-3 text-sm text-muted">{reason}</p>
      ) : null}
      <div className="flex min-h-16 items-center justify-between rounded-panel bg-surface pl-4 pr-1.5">
        <span className="text-base">Location</span>
        <LocationPicker value={location} onChange={setLocation} />
      </div>

      <SectionLabel>Photos</SectionLabel>
      <div className="grid grid-cols-3 gap-2">
        {SLOTS.map((s, i) => (
          <PhotoSlot
            key={s.label}
            label={s.label}
            icon={s.icon}
            url={slots[i] ? (urls.get(slots[i]!) ?? null) : null}
            disabled={!slots[i] && n >= MAX}
            onAdd={() => setTarget(i)}
            onRemove={() => setSlots((cur) => cur.map((f, j) => (j === i ? null : f)))}
          />
        ))}
        {extras.map((f, i) => (
          <div
            key={urls.get(f)}
            className="resolve-in relative aspect-[3/4] overflow-hidden rounded-row bg-surface"
          >
            <img
              src={urls.get(f)}
              alt={`Extra photo ${i + 1}`}
              className="h-full w-full object-cover"
            />
            <RemoveButton
              label={`Remove extra photo ${i + 1}`}
              onClick={() => setExtras((cur) => cur.filter((_, j) => j !== i))}
            />
          </div>
        ))}
        {(slots.every(Boolean) || extras.length > 0) && n < MAX ? (
          <button
            type="button"
            onClick={() => setTarget("extra")}
            aria-label="Add another photo"
            className="press flex aspect-[3/4] flex-col items-center justify-center gap-2 rounded-row bg-surface text-muted"
          >
            <span className="flex size-10 items-center justify-center rounded-full bg-well text-ink">
              <Plus className={ic} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <span className="text-[13px]">More</span>
          </button>
        ) : null}
      </div>
      <p className="px-1 text-[13px] leading-normal text-muted">
        The nameplate matters most. Straight on, no glare. Up to {MAX} photos.
      </p>

      {verify.isError ? (
        <p role="alert" className="px-1 text-sm text-block">
          {verify.error.message}
        </p>
      ) : null}
      <AddPhotoSheet
        open={target !== null}
        label={typeof target === "number" ? SLOTS[target]!.label : null}
        hint={
          typeof target === "number"
            ? SLOTS[target]!.hint
            : "Any other angle that helps: the data plate, a part, the pad."
        }
        multiple={capacity > 1}
        onClose={() => setTarget(null)}
        onFiles={add}
      />
    </Page>
  );
}

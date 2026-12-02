import { useMutation } from "@tanstack/react-query";
import { Camera, ImagePlus, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useSearch } from "wouter";
import { LocationPicker } from "@/components/location-picker";
import { Page } from "@/components/page";
import { primary } from "@/components/ui-button";
import { useElapsed } from "@/hooks/use-elapsed";
import { useSiteLocation } from "@/hooks/use-location";
import { api } from "@/lib/api";
import { preparePhoto } from "@/lib/image";
import { seedVerdict } from "@/lib/verdicts";

const MAX = 6;

export function CaptureScreen() {
  const params = new URLSearchParams(useSearch());
  const retake = params.get("retake");
  const reason = params.get("reason");
  const [, navigate] = useLocation();
  const [location, setLocation] = useSiteLocation();
  const [photos, setPhotos] = useState<File[]>([]);
  const input = useRef<HTMLInputElement>(null);
  const urls = useMemo(() => photos.map((p) => URL.createObjectURL(p)), [photos]);
  useEffect(() => () => urls.forEach((u) => URL.revokeObjectURL(u)), [urls]);

  const verify = useMutation({
    mutationFn: async () =>
      api.verify(await Promise.all(photos.map(preparePhoto)), location ?? undefined),
    onSuccess: (r) => {
      navigator.vibrate?.(10);
      navigate(`/v/${seedVerdict(r)}`);
    },
  });
  const elapsed = useElapsed(verify.isPending);

  return (
    <Page
      title={retake ? `Retake the ${retake}` : "Check a unit"}
      footer={
        <button
          type="button"
          className={primary}
          disabled={!photos.length || verify.isPending}
          onClick={() => verify.mutate()}
        >
          {verify.isPending
            ? `Checking… ${elapsed}s`
            : photos.length
              ? `Check ${photos.length} photo${photos.length > 1 ? "s" : ""}`
              : "Add a photo to check"}
        </button>
      }
    >
      {reason ? (
        <p className="rounded-panel bg-surface px-4 py-3 text-sm text-muted">{reason}</p>
      ) : null}
      <p className="-mt-2 px-1 text-[15px] leading-normal text-muted">
        Nameplate first, then the whole unit and its painted tag.
      </p>
      <div className="flex min-h-16 items-center justify-between rounded-panel bg-surface pl-4 pr-1.5">
        <span className="text-base">Location</span>
        <LocationPicker value={location} onChange={setLocation} />
      </div>
      {photos.length === 0 ? (
        <button
          type="button"
          onClick={() => input.current?.click()}
          className="press flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 rounded-card bg-surface"
        >
          <span className="flex size-14 items-center justify-center rounded-full bg-well text-ink">
            <Camera className="size-6" strokeWidth={1.7} aria-hidden="true" />
          </span>
          <span className="text-base font-medium">Take or choose photos</span>
          <span className="text-[13px] text-muted">Up to {MAX}. The nameplate matters most.</span>
        </button>
      ) : null}
      <div className={photos.length ? "grid grid-cols-3 gap-2" : "hidden"}>
        {urls.map((u, i) => (
          <div
            key={u}
            className="resolve-in relative aspect-square overflow-hidden rounded-row bg-surface"
          >
            <img src={u} alt={`Photo ${i + 1}`} className="h-full w-full object-cover" />
            <button
              type="button"
              aria-label={`Remove photo ${i + 1}`}
              onClick={() => setPhotos((p) => p.filter((_, j) => j !== i))}
              className="glass press absolute right-1.5 top-1.5 flex size-8 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur"
            >
              <X className="size-4" strokeWidth={2} />
            </button>
          </div>
        ))}
        {photos.length < MAX ? (
          <button
            type="button"
            onClick={() => input.current?.click()}
            className="press flex aspect-square flex-col items-center justify-center gap-1.5 rounded-row bg-surface text-muted"
          >
            <ImagePlus className="size-6" strokeWidth={1.6} aria-hidden="true" />
            <span className="text-xs">Add photo</span>
          </button>
        ) : null}
      </div>
      <input
        ref={input}
        type="file"
        accept="image/*"
        multiple
        hidden
        onChange={(e) => {
          const files = [...(e.target.files ?? [])];
          setPhotos((p) => [...p, ...files].slice(0, MAX));
          e.target.value = "";
        }}
      />
      {verify.isError ? (
        <p role="alert" className="px-1 text-sm text-block">
          {verify.error.message}
        </p>
      ) : null}
    </Page>
  );
}

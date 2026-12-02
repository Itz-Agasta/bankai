import { useMutation } from "@tanstack/react-query";
import { ImagePlus, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useSearch } from "wouter";
import { LocationPicker } from "@/components/location-picker";
import { ScreenHeader } from "@/components/screen-header";
import { primary, secondary } from "@/components/ui-button";
import { useElapsed } from "@/hooks/use-elapsed";
import { useSiteLocation } from "@/hooks/use-location";
import { api } from "@/lib/api";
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
    mutationFn: () => api.verify(photos, location ?? undefined),
    onSuccess: (r) => navigate(`/v/${seedVerdict(r)}`),
  });
  const elapsed = useElapsed(verify.isPending);

  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col">
      <ScreenHeader title="photo check" />
      <main className="flex flex-1 flex-col gap-4 px-4 py-5">
        {reason ? (
          <p className="rounded-panel border border-line bg-surface px-4 py-3 text-[13px] text-muted">
            {reason}
          </p>
        ) : null}
        <div>
          <h1 className="text-[28px] font-medium leading-[1.15] tracking-[-0.02em]">
            {retake ? `Retake the ${retake}` : "Photograph the unit"}
          </h1>
          <p className="mt-2 text-sm text-muted">
            Nameplate first, then the whole unit and its painted tag. Up to {MAX} photos.
          </p>
        </div>
        <div className="flex items-center justify-between rounded-panel border border-line bg-surface px-1.5">
          <span className="pl-2.5 text-[13px] text-muted">Location</span>
          <LocationPicker value={location} onChange={setLocation} />
        </div>
        <div className="grid grid-cols-3 gap-2">
          {urls.map((u, i) => (
            <div
              key={u}
              className="relative aspect-square overflow-hidden rounded-panel border border-line"
            >
              <img src={u} alt={`Photo ${i + 1}`} className="h-full w-full object-cover" />
              <button
                type="button"
                aria-label={`Remove photo ${i + 1}`}
                onClick={() => setPhotos((p) => p.filter((_, j) => j !== i))}
                className="absolute right-1 top-1 flex size-8 items-center justify-center rounded-full bg-canvas/70 text-ink backdrop-blur"
              >
                <X className="size-4" strokeWidth={1.8} />
              </button>
            </div>
          ))}
          {photos.length < MAX ? (
            <button
              type="button"
              onClick={() => input.current?.click()}
              className="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-panel border border-dashed border-line-strong text-muted transition-colors hover:border-muted hover:text-ink"
            >
              <ImagePlus className="size-5" strokeWidth={1.6} aria-hidden="true" />
              <span className="text-xs">Add photo</span>
            </button>
          ) : null}
        </div>
        <input
          ref={input}
          type="file"
          accept="image/*"
          capture="environment"
          multiple
          hidden
          onChange={(e) => {
            const files = [...(e.target.files ?? [])];
            setPhotos((p) => [...p, ...files].slice(0, MAX));
            e.target.value = "";
          }}
        />
        {verify.isError ? (
          <p role="alert" className="text-sm text-block">
            {verify.error.message}
          </p>
        ) : null}
      </main>
      <footer className="sticky bottom-0 flex gap-2 bg-canvas px-4 pb-6 pt-3.5">
        <button type="button" className={secondary} onClick={() => navigate("/")}>
          Walk mode
        </button>
        <button
          type="button"
          className={primary}
          disabled={!photos.length || verify.isPending}
          onClick={() => verify.mutate()}
        >
          {verify.isPending ? `Checking ${elapsed}s` : "Check"}
        </button>
      </footer>
    </div>
  );
}

import { Dialog } from "radix-ui";
import { X } from "lucide-react";
import { useState } from "react";
import { uploadUrl } from "@/lib/api";
import type { PhotoRef } from "@/lib/region";
import { cn } from "@/lib/utils";

type Size = { w: number; h: number };

function Box({ photo, size, fit }: { photo: PhotoRef; size: Size; fit: "slice" | "meet" }) {
  const b = photo.box;
  if (!b) return null;
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${size.w} ${size.h}`}
      preserveAspectRatio={`xMidYMid ${fit}`}
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      <rect
        x={b.x}
        y={b.y}
        width={b.w}
        height={b.h}
        rx={6}
        fill="none"
        stroke="#fff"
        strokeWidth={Math.max(2, size.w / 300)}
      />
    </svg>
  );
}

export function PhotoBox({ photo, className }: { photo: PhotoRef; className?: string }) {
  const [size, setSize] = useState<Size | null>(null);
  const src = uploadUrl(photo.file);
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button
          type="button"
          aria-label="View photo full screen"
          className={cn("press relative block overflow-hidden rounded-panel bg-surface", className)}
        >
          <img
            src={src}
            alt=""
            className="block h-full w-full object-cover"
            onLoad={(e) =>
              setSize({ w: e.currentTarget.naturalWidth, h: e.currentTarget.naturalHeight })
            }
          />
          {size ? <Box photo={photo} size={size} fit="slice" /> : null}
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/90 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 pb-[calc(env(safe-area-inset-bottom,0px)+16px)] pt-[calc(env(safe-area-inset-top,0px)+56px)] outline-none data-[state=open]:animate-in data-[state=open]:zoom-in-95 data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:zoom-out-95 data-[state=closed]:fade-out-0"
        >
          <Dialog.Title className="sr-only">Photo Bankai checked</Dialog.Title>
          <Dialog.Close asChild>
            <button
              type="button"
              aria-label="Close photo"
              className="relative max-h-full max-w-full cursor-zoom-out"
              style={size ? { aspectRatio: `${size.w} / ${size.h}` } : undefined}
            >
              <img
                src={src}
                alt="Photo Bankai checked, with the area it read outlined"
                className="block max-h-[calc(100dvh-120px)] max-w-full object-contain"
              />
              {size ? <Box photo={photo} size={size} fit="meet" /> : null}
            </button>
          </Dialog.Close>
          <Dialog.Close
            aria-label="Close photo"
            className="press absolute right-4 top-[calc(env(safe-area-inset-top,0px)+12px)] flex size-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur"
          >
            <X className="size-5" strokeWidth={2} />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

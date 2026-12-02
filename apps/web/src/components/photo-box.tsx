import { useState } from "react";
import { uploadUrl } from "@/lib/api";
import type { PhotoRef } from "@/lib/region";
import { cn } from "@/lib/utils";

export function PhotoBox({ photo, className }: { photo: PhotoRef; className?: string }) {
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  const b = photo.box;
  return (
    <figure
      className={cn(
        "relative overflow-hidden rounded-panel border border-line bg-surface",
        className,
      )}
    >
      <img
        src={uploadUrl(photo.file)}
        alt="Photo Bankai checked"
        className="block h-full w-full object-cover"
        onLoad={(e) =>
          setSize({ w: e.currentTarget.naturalWidth, h: e.currentTarget.naturalHeight })
        }
      />
      {b && size ? (
        <svg
          aria-hidden="true"
          viewBox={`0 0 ${size.w} ${size.h}`}
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full"
        >
          <rect
            x={b.x}
            y={b.y}
            width={b.w}
            height={b.h}
            rx={6}
            fill="none"
            stroke="#EDEEF0"
            strokeWidth={Math.max(2, size.w / 300)}
          />
        </svg>
      ) : null}
    </figure>
  );
}

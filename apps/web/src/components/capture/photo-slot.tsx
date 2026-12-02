import { Plus, X } from "lucide-react";
import type { ReactNode } from "react";

export function PhotoSlot({
  label,
  icon,
  url,
  onAdd,
  onRemove,
}: {
  label: string;
  icon: ReactNode;
  url: string | null;
  onAdd: () => void;
  onRemove: () => void;
}) {
  if (url)
    return (
      <div className="resolve-in relative aspect-[3/4] overflow-hidden rounded-row bg-surface">
        <img src={url} alt={label} className="h-full w-full object-cover" />
        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-2.5 pb-2 pt-6 text-xs font-medium text-white">
          {label}
        </span>
        <button
          type="button"
          aria-label={`Remove ${label.toLowerCase()} photo`}
          onClick={onRemove}
          className="glass press absolute right-1.5 top-1.5 flex size-8 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur"
        >
          <X className="size-4" strokeWidth={2} />
        </button>
      </div>
    );
  return (
    <button
      type="button"
      onClick={onAdd}
      aria-label={`Add ${label.toLowerCase()} photo`}
      className="press relative flex aspect-[3/4] flex-col items-center justify-center gap-2 rounded-row bg-surface text-muted"
    >
      <span className="flex size-10 items-center justify-center rounded-full bg-well text-ink">
        {icon}
      </span>
      <span className="text-[13px] text-ink-2">{label}</span>
      <Plus
        className="absolute right-2 top-2 size-4 text-faint"
        strokeWidth={2}
        aria-hidden="true"
      />
    </button>
  );
}

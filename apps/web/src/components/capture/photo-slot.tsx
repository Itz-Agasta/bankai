import { Plus, X } from "lucide-react";
import type { ReactNode } from "react";

/** 44px tap target, 28px circle: easy to hit with a glove, light on a small tile. */
export function RemoveButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="press absolute right-0 top-0 flex size-11 items-center justify-center"
    >
      <span className="glass flex size-7 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur">
        <X className="size-3.5" strokeWidth={2.2} />
      </span>
    </button>
  );
}

export function PhotoSlot({
  label,
  icon,
  url,
  disabled,
  onAdd,
  onRemove,
}: {
  label: string;
  icon: ReactNode;
  url: string | null;
  disabled?: boolean;
  onAdd: () => void;
  onRemove: () => void;
}) {
  if (url)
    return (
      <div className="resolve-in relative aspect-[3/4] overflow-hidden rounded-row bg-surface">
        <button
          type="button"
          onClick={onAdd}
          aria-label={`Replace ${label.toLowerCase()} photo`}
          className="block h-full w-full"
        >
          <img src={url} alt="" className="h-full w-full object-cover" />
          <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-2.5 pb-2 pt-6 text-left text-xs font-medium text-white">
            {label}
          </span>
        </button>
        <RemoveButton label={`Remove ${label.toLowerCase()} photo`} onClick={onRemove} />
      </div>
    );
  return (
    <button
      type="button"
      onClick={onAdd}
      disabled={disabled}
      aria-label={`Add ${label.toLowerCase()} photo`}
      className="press relative flex aspect-[3/4] flex-col items-center justify-center gap-2 rounded-row bg-surface text-muted disabled:opacity-40"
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

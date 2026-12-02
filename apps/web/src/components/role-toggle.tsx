import { useId } from "react";
import { ROLES, type Role } from "@/lib/api";
import { cn } from "@/lib/utils";

export function RoleToggle({ value, onChange }: { value: Role; onChange: (r: Role) => void }) {
  const label = useId();
  return (
    <div className="flex items-center justify-between gap-3">
      <span id={label} className="text-sm text-muted">
        Approve as
      </span>
      <div role="group" aria-labelledby={label} className="flex rounded-full bg-well p-1">
        {ROLES.map((r) => (
          <button
            key={r}
            type="button"
            aria-pressed={value === r}
            onClick={() => onChange(r)}
            className={cn(
              "h-8 rounded-full px-3.5 font-mono text-xs transition-[background-color,color,box-shadow] duration-150",
              value === r ? "bg-surface text-ink shadow-[0_1px_2px_rgb(0_0_0/0.12)]" : "text-muted",
            )}
          >
            {r}
          </button>
        ))}
      </div>
    </div>
  );
}

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { ROLES, type Role } from "@/lib/api";

export function RoleToggle({ value, onChange }: { value: Role; onChange: (r: Role) => void }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-faint">Approve as</span>
      <ToggleGroup
        type="single"
        value={value}
        onValueChange={(v) => v && onChange(v as Role)}
        aria-label="Approver role"
        className="gap-1.5"
      >
        {ROLES.map((r) => (
          <ToggleGroupItem
            key={r}
            value={r}
            className="h-[34px] rounded-full border border-line-strong px-3 font-mono text-xs text-muted data-[state=on]:border-ink data-[state=on]:bg-white/[0.06] data-[state=on]:text-ink"
          >
            {r}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
}

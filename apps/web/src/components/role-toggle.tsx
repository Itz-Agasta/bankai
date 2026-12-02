import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { ROLES, type Role } from "@/lib/api";

export function RoleToggle({ value, onChange }: { value: Role; onChange: (r: Role) => void }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-sm text-muted">Approve as</span>
      <ToggleGroup
        type="single"
        value={value}
        onValueChange={(v) => v && onChange(v as Role)}
        aria-label="Approver role"
        className="gap-0 rounded-full bg-well p-1"
      >
        {ROLES.map((r) => (
          <ToggleGroupItem
            key={r}
            value={r}
            className="h-8 rounded-full px-3.5 font-mono text-xs text-muted transition-colors data-[state=on]:bg-surface data-[state=on]:text-ink data-[state=on]:shadow-sm"
          >
            {r}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
}

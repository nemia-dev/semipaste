import { Link, Unlock, type LucideIcon } from "lucide-react";
import type { DropVisibility } from "@/features/create-drop/hooks/useCreateDrop";
import { cn } from "@/lib/utils";

type VisibilityToggleProps = {
    onChange: (value: DropVisibility) => void;
    value: DropVisibility;
};

const options = [
    { icon: Unlock, label: "Public", value: "public" },
    { icon: Link, label: "Unlisted", value: "unlisted" },
] satisfies { icon: LucideIcon; label: string; value: DropVisibility }[];

export function VisibilityToggle({ onChange, value }: VisibilityToggleProps) {
    return (
        <div className="app-control grid h-11 grid-cols-2 overflow-hidden rounded-xl">
            {options.map(({ icon: Icon, label, value: optionValue }) => {
                const active = value === optionValue;

                return (
                    <button
                        aria-pressed={active}
                        className={cn(
                            "inline-flex min-w-0 items-center justify-center gap-2 border-r border-[var(--app-border)] px-3 text-sm text-[var(--app-muted)] last:border-r-0",
                            active && "app-accent-soft border-[var(--app-primary)]",
                        )}
                        key={optionValue}
                        onClick={() => onChange(optionValue)}
                        type="button"
                    >
                        <Icon className="size-4" />
                        <span className="truncate">{label}</span>
                    </button>
                );
            })}
        </div>
    );
}

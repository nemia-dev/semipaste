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
        <div className="grid h-11 grid-cols-2 overflow-hidden rounded-lg border border-white/10 bg-[#080c16]">
            {options.map(({ icon: Icon, label, value: optionValue }) => {
                const active = value === optionValue;

                return (
                    <button
                        aria-pressed={active}
                        className={cn(
                            "inline-flex min-w-0 items-center justify-center gap-2 border-r border-white/10 px-3 text-sm text-slate-300 last:border-r-0",
                            active && "border border-violet-400/70 bg-violet-500/14 text-violet-200",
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

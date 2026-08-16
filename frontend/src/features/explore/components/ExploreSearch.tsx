import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";

export function ExploreSearch({
    onChange,
    value,
}: {
    onChange: (value: string) => void;
    value: string;
}) {
    return (
        <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-[var(--app-primary)]" />
            <Input
                aria-label="Search pastes by title or author"
                className="app-control h-12 rounded-xl pl-12 pr-12 text-sm placeholder:text-[var(--app-muted)]"
                onChange={(event) => onChange(event.target.value)}
                placeholder="Search by title or author..."
                type="search"
                value={value}
            />
            {value ? (
                <button
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 inline-flex size-7 -translate-y-1/2 items-center justify-center rounded-lg text-[var(--app-muted)] transition-colors hover:bg-[var(--app-surface-muted)] hover:text-[var(--app-foreground)]"
                    onClick={() => onChange("")}
                    type="button"
                >
                    <X className="size-4" />
                </button>
            ) : null}
        </div>
    );
}

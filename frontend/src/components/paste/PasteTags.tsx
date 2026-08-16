import { cn } from "@/lib/utils";

export function PasteTags({
    className,
    extraCount,
    tags,
}: {
    className?: string;
    extraCount?: number;
    tags: string[];
}) {
    return (
        <div className={cn("flex flex-wrap gap-1.5", className)}>
            {tags.map((tag) => (
                <span
                    key={tag}
                    className="rounded-lg border border-[var(--app-border)] bg-[var(--app-surface-muted)] px-2.5 py-1 text-xs text-[var(--app-muted)]"
                >
                    {tag}
                </span>
            ))}
            {extraCount ? (
                <span className="rounded-lg border border-[var(--app-border)] bg-[var(--app-surface-muted)] px-2.5 py-1 text-xs text-[var(--app-muted)]">
                    +{extraCount}
                </span>
            ) : null}
        </div>
    );
}

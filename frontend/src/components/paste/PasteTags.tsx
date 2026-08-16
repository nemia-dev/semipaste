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
                    className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-slate-300"
                >
                    {tag}
                </span>
            ))}
            {extraCount ? (
                <span className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-slate-300">
                    +{extraCount}
                </span>
            ) : null}
        </div>
    );
}

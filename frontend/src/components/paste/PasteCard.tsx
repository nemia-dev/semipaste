import { Link } from "@tanstack/react-router";
import { FileText, UserRound } from "lucide-react";
import { LanguageBadge } from "@/components/paste/LanguageBadge";
import { PasteRatingButtons } from "@/components/paste/PasteRatingButtons";
import { PasteTags } from "@/components/paste/PasteTags";
import type { PasteSummary } from "@/components/paste/types";
import { cn } from "@/lib/utils";

export function PasteCard({
    isRating,
    onLike,
    paste,
}: {
    isRating?: boolean;
    onLike?: (paste: PasteSummary) => void;
    paste: PasteSummary;
}) {
    return (
        <article className="group grid min-w-[1100px] grid-cols-[minmax(420px,2.5fr)_190px_minmax(180px,1.2fr)_150px_110px] items-center gap-6 border-b border-[var(--app-border)] px-6 py-5 transition-colors last:border-b-0 hover:bg-[var(--app-surface-muted)]">
            <div className="grid min-w-0 grid-cols-[2.5rem_1fr] gap-x-4">
                <span className="flex size-10 items-center justify-center rounded-xl bg-[var(--app-primary-soft)] text-[var(--app-primary)]">
                    <FileText className="size-5" />
                </span>
                <div className="min-w-0">
                    <Link
                        className="block truncate text-sm font-semibold text-[var(--app-foreground)] hover:text-[var(--app-primary)]"
                        params={{ pasteId: paste.id }}
                        to="/pastes/$pasteId"
                    >
                        {paste.title}
                    </Link>
                    <p className="mt-1 truncate text-sm text-[var(--app-muted)]">{paste.description}</p>
                    <PasteTags className="mt-2" extraCount={paste.extraTagCount} tags={paste.tags} />
                </div>
            </div>

            <LanguageBadge language={paste.language} />

            <div
                className={cn(
                    "inline-flex min-w-0 items-center gap-2 text-sm",
                    paste.author.anonymous ? "text-[var(--app-primary)]" : "text-[var(--app-foreground)]",
                )}
            >
                {paste.author.avatar ? (
                    <span className="flex size-7 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[var(--app-primary-soft)] text-xs font-semibold text-[var(--app-primary)]">
                        {paste.author.avatar}
                    </span>
                ) : (
                    <UserRound className="size-5 shrink-0 text-[var(--app-primary)]" />
                )}
                <span className="truncate">{paste.author.name}</span>
            </div>

            <span className="text-sm text-[var(--app-muted)]">{paste.createdAt}</span>

            <PasteRatingButtons
                isRated={paste.isRated}
                isRating={isRating}
                likes={paste.likes}
                onLike={() => onLike?.(paste)}
                ratingValue={paste.ratingValue}
            />

        </article>
    );
}

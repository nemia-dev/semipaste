import { Link } from "@tanstack/react-router";
import { FileText, UserRound } from "lucide-react";
import { LanguageBadge } from "@/components/paste/LanguageBadge";
import { PasteRatingButtons } from "@/components/paste/PasteRatingButtons";
import { PasteTags } from "@/components/paste/PasteTags";
import type { PasteSummary } from "@/components/paste/types";

export function DropGrid({
    isRating,
    onLike,
    pastes,
}: {
    isRating?: boolean;
    onLike: (paste: PasteSummary) => void;
    pastes: PasteSummary[];
}) {
    return (
        <div className="grid gap-4 md:grid-cols-2">
            {pastes.map((paste) => (
                <article className="app-surface-raised rounded-2xl border border-[var(--app-border)] p-4 transition-colors hover:border-[var(--app-primary-border)]" key={paste.id}>
                    <div className="flex items-start justify-between gap-3">
                        <div className="grid min-w-0 grid-cols-[2.25rem_1fr] gap-3">
                            <span className="flex size-9 items-center justify-center rounded-xl bg-[var(--app-primary-soft)] text-[var(--app-primary)]">
                                <FileText className="size-4" />
                            </span>
                            <div className="min-w-0">
                                <Link
                                    className="block truncate text-sm font-semibold text-[var(--app-foreground)] hover:text-[var(--app-primary)]"
                                    params={{ pasteId: paste.id }}
                                    to="/pastes/$pasteId"
                                >
                                    {paste.title}
                                </Link>
                                <p className="mt-1 line-clamp-2 text-sm text-[var(--app-muted)]">{paste.description}</p>
                            </div>
                        </div>
                        <LanguageBadge language={paste.language} />
                    </div>
                    <PasteTags className="mt-4" tags={paste.tags} />
                    <div className="mt-4 flex items-center justify-between gap-3 border-t border-[var(--app-border)] pt-3">
                        <span className="inline-flex min-w-0 items-center gap-2 text-sm text-[var(--app-muted)]">
                            <UserRound className="size-4 shrink-0 text-[var(--app-primary)]" />
                            <span className="truncate">{paste.author.name}</span>
                        </span>
                        <PasteRatingButtons
                            isRated={paste.isRated}
                            isRating={isRating}
                            likes={paste.likes}
                            onLike={() => onLike(paste)}
                            ratingValue={paste.ratingValue}
                        />
                    </div>
                </article>
            ))}
        </div>
    );
}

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
        <div className="grid gap-3 md:grid-cols-2">
            {pastes.map((paste) => (
                <article className="rounded-lg border border-white/10 bg-[#090d18] p-4" key={paste.id}>
                    <div className="flex items-start justify-between gap-3">
                        <div className="grid min-w-0 grid-cols-[1.5rem_1fr] gap-3">
                            <FileText className="mt-0.5 size-5 text-violet-300" />
                            <div className="min-w-0">
                                <h3 className="truncate text-sm font-semibold text-slate-100">{paste.title}</h3>
                                <p className="mt-1 line-clamp-2 text-sm text-slate-400">{paste.description}</p>
                            </div>
                        </div>
                        <LanguageBadge language={paste.language} />
                    </div>
                    <PasteTags className="mt-4" tags={paste.tags} />
                    <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/10 pt-3">
                        <span className="inline-flex min-w-0 items-center gap-2 text-sm text-slate-300">
                            <UserRound className="size-4 shrink-0 text-violet-300" />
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

import { FileText, Globe2, Lock, UserRound } from "lucide-react";
import { LanguageBadge } from "@/components/paste/LanguageBadge";
import { PasteRatingButtons } from "@/components/paste/PasteRatingButtons";
import { PasteTags } from "@/components/paste/PasteTags";
import { cn } from "@/lib/utils";
import type { PasteSummary } from "@/components/paste/types";

const visibilityIcon = {
    Public: Globe2,
    Unlisted: Lock,
    Private: Lock,
};

export function PasteCard({
    isRating,
    onLike,
    paste,
}: {
    isRating?: boolean;
    onLike?: (paste: PasteSummary) => void;
    paste: PasteSummary;
}) {
    const VisibilityIcon = visibilityIcon[paste.visibility];

    return (
        <article className="grid min-w-[970px] grid-cols-[minmax(330px,1.75fr)_160px_170px_110px_100px_120px] items-center gap-5 border-b border-white/10 px-5 py-4 last:border-b-0">
            <div className="grid grid-cols-[1.75rem_1fr] gap-x-4">
                <FileText className="mt-1 size-6 text-violet-300" />
                <div className="min-w-0">
                    <h3 className="truncate text-sm font-semibold text-slate-100">{paste.title}</h3>
                    <p className="mt-1 truncate text-sm text-slate-400">{paste.description}</p>
                    <PasteTags className="mt-2" extraCount={paste.extraTagCount} tags={paste.tags} />
                </div>
            </div>

            <LanguageBadge language={paste.language} />

            <div
                className={cn(
                    "inline-flex min-w-0 items-center gap-2 text-sm",
                    paste.author.anonymous ? "text-violet-300" : "text-slate-200",
                )}
            >
                {paste.author.avatar ? (
                    <span className="flex size-6 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white/10 text-xs">
                        {paste.author.avatar}
                    </span>
                ) : (
                    <UserRound className="size-5 shrink-0 text-violet-300" />
                )}
                <span className="truncate">{paste.author.name}</span>
            </div>

            <span className="text-sm text-slate-300">{paste.createdAt}</span>

            <PasteRatingButtons
                isRated={paste.isRated}
                isRating={isRating}
                likes={paste.likes}
                onLike={() => onLike?.(paste)}
                ratingValue={paste.ratingValue}
            />

            <span
                className={cn(
                    "inline-flex items-center gap-2 text-sm",
                    paste.visibility === "Public" ? "text-violet-300" : "text-slate-300",
                )}
            >
                <VisibilityIcon className="size-4" />
                {paste.visibility}
            </span>
        </article>
    );
}

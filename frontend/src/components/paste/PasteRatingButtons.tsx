import { ThumbsUp } from "lucide-react";
import { cn } from "@/lib/utils";

export function PasteRatingButtons({
    isRated,
    isRating,
    likes,
    onLike,
    ratingValue,
}: {
    isRated: boolean;
    isRating?: boolean;
    likes: number;
    onLike: () => void;
    ratingValue?: number | null;
}) {
    return (
        <button
            aria-label={isRated && ratingValue === 1 ? "Remove like" : "Like drop"}
            className={cn(
                "inline-flex h-8 items-center gap-2 rounded-md px-2 text-sm font-medium text-emerald-300 transition-colors hover:bg-emerald-500/10 disabled:cursor-wait disabled:opacity-60",
                isRated && ratingValue === 1 && "bg-emerald-500/15",
            )}
            disabled={isRating}
            onClick={onLike}
            type="button"
        >
            <ThumbsUp className="size-4" />
            {likes}
        </button>
    );
}

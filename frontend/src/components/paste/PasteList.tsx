import { ChevronLeft, ChevronRight } from "lucide-react";
import type React from "react";
import { PasteCard } from "@/components/paste/PasteCard";
import { cn } from "@/lib/utils";
import type { PasteSummary } from "@/components/paste/types";

const headers = ["Drop", "Language", "Author", "Created", "Likes", "Visibility"];

export function PasteList({
    isRating,
    onLike,
    onPageChange,
    page,
    pastes,
    totalPages,
}: {
    isRating?: boolean;
    onLike: (paste: PasteSummary) => void;
    onPageChange: (page: number) => void;
    page: number;
    pastes: PasteSummary[];
    totalPages: number;
}) {
    const pages = getVisiblePages(page, totalPages);

    return (
        <section className="overflow-hidden rounded-lg border border-white/10 bg-[#060a13]">
            <div className="overflow-x-auto">
                <div className="min-w-[970px]">
                    <div className="grid grid-cols-[minmax(330px,1.75fr)_160px_170px_110px_100px_120px] gap-5 bg-white/[0.035] px-5 py-3 text-xs font-medium uppercase text-slate-400">
                        {headers.map((header) => (
                            <span key={header}>{header}</span>
                        ))}
                    </div>
                    {pastes.map((paste) => (
                        <PasteCard isRating={isRating} key={paste.id} onLike={onLike} paste={paste} />
                    ))}
                </div>
            </div>

            {totalPages > 1 ? (
                <div className="flex items-center justify-center gap-2 border-t border-white/10 px-4 py-3">
                    <PaginationButton disabled={page === 1} onClick={() => onPageChange(page - 1)}>
                        <ChevronLeft className="size-4" />
                        Prev
                    </PaginationButton>
                    {pages.map((visiblePage) => (
                        <PaginationButton
                            active={visiblePage === page}
                            key={visiblePage}
                            onClick={() => onPageChange(visiblePage)}
                        >
                            {visiblePage}
                        </PaginationButton>
                    ))}
                    <PaginationButton disabled={page === totalPages} onClick={() => onPageChange(page + 1)}>
                        Next
                        <ChevronRight className="size-4" />
                    </PaginationButton>
                </div>
            ) : null}
        </section>
    );
}

function PaginationButton({
    active,
    children,
    disabled,
    onClick,
}: {
    active?: boolean;
    children: React.ReactNode;
    disabled?: boolean;
    onClick: () => void;
}) {
    return (
        <button
            className={cn(
                "inline-flex h-8 min-w-8 items-center justify-center gap-1 rounded-md border border-white/10 px-2.5 text-sm text-slate-300 transition-colors hover:bg-white/[0.05] hover:text-white disabled:cursor-not-allowed disabled:opacity-40",
                active && "border-violet-400/60 bg-violet-500/80 text-white hover:bg-violet-500/80",
            )}
            disabled={disabled}
            onClick={onClick}
            type="button"
        >
            {children}
        </button>
    );
}

function getVisiblePages(page: number, totalPages: number) {
    const firstPage = Math.max(1, Math.min(page - 2, totalPages - 4));
    const lastPage = Math.min(totalPages, firstPage + 4);

    return Array.from({ length: lastPage - firstPage + 1 }, (_, index) => firstPage + index);
}

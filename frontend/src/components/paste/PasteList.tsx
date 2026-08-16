import { ChevronLeft, ChevronRight } from "lucide-react";
import type React from "react";
import { PasteCard } from "@/components/paste/PasteCard";
import { cn } from "@/lib/utils";
import type { PasteSummary } from "@/components/paste/types";

const headers = ["Paste", "Language", "Author", "Created", "Likes"];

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
        <section className="app-surface overflow-hidden rounded-2xl border border-[var(--app-border)]">
            <div className="overflow-x-auto">
                <div className="min-w-[1100px]">
                    <div className="app-surface-muted grid grid-cols-[minmax(420px,2.5fr)_190px_minmax(180px,1.2fr)_150px_110px] gap-6 px-6 py-4 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--app-muted)]">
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
                <div className="flex items-center justify-center gap-2 border-t border-[var(--app-border)] px-4 py-3">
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
                "app-control inline-flex h-9 min-w-9 items-center justify-center gap-1 rounded-xl px-2.5 text-sm text-[var(--app-muted)] transition-colors hover:bg-[var(--app-surface-muted)] hover:text-[var(--app-foreground)] disabled:cursor-not-allowed disabled:opacity-40",
                active && "app-accent-soft hover:bg-[var(--app-primary-soft)]",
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

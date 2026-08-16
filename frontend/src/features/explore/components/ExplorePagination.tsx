import { ChevronLeft, ChevronRight } from "lucide-react";

type ExplorePaginationProps = {
    onPageChange: (page: number) => void;
    page: number;
    totalPages: number;
};

export function ExplorePagination({ onPageChange, page, totalPages }: ExplorePaginationProps) {
    if (totalPages <= 1) return null;

    return (
        <div className="mt-5 flex items-center justify-center gap-3">
            <button
                aria-label="Previous page"
                className="app-control inline-flex h-10 items-center gap-1 rounded-xl px-3 text-sm text-[var(--app-muted)] transition-colors hover:bg-[var(--app-surface-muted)] hover:text-[var(--app-foreground)] disabled:cursor-not-allowed disabled:opacity-40"
                disabled={page === 1}
                onClick={() => onPageChange(page - 1)}
                type="button"
            >
                <ChevronLeft className="size-4" />
                Previous
            </button>
            <span className="text-sm text-[var(--app-muted)]">
                Page <strong className="font-semibold text-[var(--app-foreground)]">{page}</strong> of {totalPages}
            </span>
            <button
                aria-label="Next page"
                className="app-control inline-flex h-10 items-center gap-1 rounded-xl px-3 text-sm text-[var(--app-muted)] transition-colors hover:bg-[var(--app-surface-muted)] hover:text-[var(--app-foreground)] disabled:cursor-not-allowed disabled:opacity-40"
                disabled={page === totalPages}
                onClick={() => onPageChange(page + 1)}
                type="button"
            >
                Next
                <ChevronRight className="size-4" />
            </button>
        </div>
    );
}

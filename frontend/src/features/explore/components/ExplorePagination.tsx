import { ChevronLeft, ChevronRight } from "lucide-react";

type ExplorePaginationProps = {
    onPageChange: (page: number) => void;
    page: number;
    totalPages: number;
};

export function ExplorePagination({ onPageChange, page, totalPages }: ExplorePaginationProps) {
    if (totalPages <= 1) return null;

    return (
        <div className="mt-3 flex items-center justify-center gap-3">
            <button
                className="inline-flex h-9 items-center gap-1 rounded-md border border-white/10 px-3 text-sm text-slate-300 disabled:opacity-40"
                disabled={page === 1}
                onClick={() => onPageChange(page - 1)}
                type="button"
            >
                <ChevronLeft className="size-4" />
                Prev
            </button>
            <span className="text-sm text-slate-400">
                Page {page} of {totalPages}
            </span>
            <button
                className="inline-flex h-9 items-center gap-1 rounded-md border border-white/10 px-3 text-sm text-slate-300 disabled:opacity-40"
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

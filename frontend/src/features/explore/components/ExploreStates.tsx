import { LoaderCircle, SearchX } from "lucide-react";

export function ExploreLoadingState() {
    return (
        <div className="app-surface-raised flex items-center gap-3 rounded-2xl border border-[var(--app-border)] p-6 text-sm text-[var(--app-muted)]">
            <LoaderCircle className="size-5 animate-spin text-[var(--app-primary)]" />
            Loading pastes...
        </div>
    );
}

export function ExploreErrorState() {
    return (
        <p className="rounded-2xl border border-rose-400/30 bg-rose-500/10 p-6 text-sm text-rose-700 dark:text-rose-200">
            Unable to load pastes. Please refresh and try again.
        </p>
    );
}

export function ExploreEmptyState() {
    return (
        <div className="app-surface-raised flex flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--app-border)] px-6 py-16 text-center">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-[var(--app-primary-soft)] text-[var(--app-primary)]">
                <SearchX className="size-6" />
            </span>
            <h2 className="mt-4 text-base font-semibold text-[var(--app-foreground)]">No pastes found</h2>
            <p className="mt-1 max-w-sm text-sm text-[var(--app-muted)]">
                Try changing the filters or check back when more public pastes are available.
            </p>
        </div>
    );
}

import { ChevronLeft, ChevronRight } from "lucide-react";
import { PasteList } from "@/components/paste/PasteList";
import { DropFilters } from "@/pages/explore/components/DropFilters";
import { DropGrid } from "@/pages/explore/components/DropGrid";
import { ExploreHeader } from "@/pages/explore/components/ExploreHeader";
import { ExploreSidebar } from "@/pages/explore/components/ExploreSidebar";
import { useExploreDrops } from "@/pages/explore/hooks/useExploreDrops";

export function ExploreDropsPage() {
    const explore = useExploreDrops();

    return (
        <main className="mx-auto grid w-full max-w-[1880px] gap-5 px-4 py-5 sm:px-6 xl:grid-cols-[minmax(0,2.55fr)_minmax(360px,0.98fr)]">
            <section className="min-w-0 rounded-lg border border-cyan-400/25 bg-[#060a13] p-4 shadow-[0_0_60px_rgba(14,165,233,0.08)] sm:p-5">
                <ExploreHeader />
                <DropFilters
                    languages={explore.languages}
                    mode={explore.mode}
                    onLanguageChange={explore.updateLanguage}
                    onModeChange={explore.setMode}
                    onPeriodChange={explore.setPeriod}
                    onTagChange={explore.updateTag}
                    onViewChange={explore.setView}
                    period={explore.period}
                    selectedLanguage={explore.language}
                    selectedTag={explore.tag}
                    tags={explore.trendingTags}
                    view={explore.view}
                />

                {explore.ratingError ? (
                    <p className="mb-4 rounded-md border border-red-400/30 bg-red-500/10 px-3 py-2 text-sm text-red-200">
                        {explore.ratingError}
                    </p>
                ) : null}

                {explore.loading && !explore.pastes.length ? <LoadingState /> : null}
                {explore.error ? <ErrorState /> : null}
                {!explore.loading && !explore.error && !explore.pastes.length ? <EmptyState /> : null}
                {explore.pastes.length && explore.view === "list" ? (
                    <PasteList
                        isRating={explore.isRating}
                        onLike={explore.toggleLike}
                        onPageChange={explore.setPage}
                        page={explore.page}
                        pastes={explore.pastes}
                        totalPages={explore.totalPages}
                    />
                ) : null}
                {explore.pastes.length && explore.view === "grid" ? (
                    <>
                        <DropGrid isRating={explore.isRating} onLike={explore.toggleLike} pastes={explore.pastes} />
                        <GridPagination
                            onPageChange={explore.setPage}
                            page={explore.page}
                            totalPages={explore.totalPages}
                        />
                    </>
                ) : null}
            </section>

            <ExploreSidebar
                featuredPaste={explore.featuredPaste}
                onTagSelect={explore.selectTrendingTag}
                popularLanguages={explore.popularLanguages}
                selectedTag={explore.tag}
                stats={explore.stats}
                trendingTags={explore.trendingTags}
            />
        </main>
    );
}

function LoadingState() {
    return <p className="rounded-lg border border-white/10 bg-[#090d18] p-6 text-sm text-slate-400">Loading drops...</p>;
}

function ErrorState() {
    return (
        <p className="rounded-lg border border-red-400/30 bg-red-500/10 p-6 text-sm text-red-200">
            Unable to load drops. Please refresh and try again.
        </p>
    );
}

function EmptyState() {
    return (
        <p className="rounded-lg border border-white/10 bg-[#090d18] p-6 text-sm text-slate-400">
            No public drops match these filters.
        </p>
    );
}

function GridPagination({
    onPageChange,
    page,
    totalPages,
}: {
    onPageChange: (page: number) => void;
    page: number;
    totalPages: number;
}) {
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

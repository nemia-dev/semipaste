import { PageContainer } from "@/components/layout/PageContainer";
import { PasteList } from "@/components/paste/PasteList";
import { DropFilters } from "@/features/explore/components/DropFilters";
import { DropGrid } from "@/features/explore/components/DropGrid";
import { ExplorePagination } from "@/features/explore/components/ExplorePagination";
import { ExploreSidebar } from "@/features/explore/components/ExploreSidebar";
import {
    ExploreEmptyState,
    ExploreErrorState,
    ExploreLoadingState,
} from "@/features/explore/components/ExploreStates";
import { useExploreDrops } from "@/features/explore/hooks/useExploreDrops";

export function ExploreDropsPage() {
    const explore = useExploreDrops();
    const hasResults = explore.pastes.length > 0;

    return (
        <main className="py-6 sm:py-8">
            <PageContainer className="max-w-[1680px]">
                <div className="grid items-start gap-7 xl:grid-cols-[minmax(0,1fr)_320px]">
                    <section className="app-surface min-w-0 overflow-hidden rounded-3xl border border-[var(--app-border)] shadow-[0_20px_60px_rgb(15_23_42/0.08)]">
                        <div className="p-4 sm:p-6">
                            <DropFilters
                                languages={explore.languages}
                                mode={explore.mode}
                                onLanguageChange={explore.updateLanguage}
                                onModeChange={explore.setMode}
                                onPeriodChange={explore.setPeriod}
                                onSearch={explore.updateSearch}
                                onTagChange={explore.updateTag}
                                onViewChange={explore.setView}
                                period={explore.period}
                                search={explore.search}
                                selectedLanguage={explore.language}
                                selectedTag={explore.tag}
                                tags={explore.trendingTags}
                                totalCount={explore.totalCount}
                                view={explore.view}
                            />

                            {explore.ratingError ? (
                                <p
                                    aria-live="polite"
                                    className="mb-5 rounded-xl border border-rose-400/30 bg-rose-500/10 px-3 py-2 text-sm text-rose-700 dark:text-rose-200"
                                >
                                    {explore.ratingError}
                                </p>
                            ) : null}
                        </div>

                        <div
                            aria-busy={explore.loading}
                            className="px-4 pb-4 sm:px-6 sm:pb-6"
                        >
                            {explore.loading && !hasResults ? <ExploreLoadingState /> : null}
                            {explore.error ? <ExploreErrorState /> : null}
                            {!explore.loading && !explore.error && !hasResults ? <ExploreEmptyState /> : null}
                            {hasResults && explore.view === "list" ? (
                                <PasteList
                                    isRating={explore.isRating}
                                    onLike={explore.toggleLike}
                                    onPageChange={explore.setPage}
                                    page={explore.page}
                                    pastes={explore.pastes}
                                    totalPages={explore.totalPages}
                                />
                            ) : null}
                            {hasResults && explore.view === "grid" ? (
                                <>
                                    <DropGrid isRating={explore.isRating} onLike={explore.toggleLike} pastes={explore.pastes} />
                                    <ExplorePagination
                                        onPageChange={explore.setPage}
                                        page={explore.page}
                                        totalPages={explore.totalPages}
                                    />
                                </>
                            ) : null}
                        </div>
                    </section>

                    <ExploreSidebar
                        featuredPaste={explore.featuredPaste}
                        onTagSelect={explore.selectTrendingTag}
                        popularLanguages={explore.popularLanguages}
                        selectedTag={explore.tag}
                        stats={explore.stats}
                        trendingTags={explore.trendingTags}
                    />
                </div>
            </PageContainer>
        </main>
    );
}

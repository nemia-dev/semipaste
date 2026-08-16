import { PageContainer } from "@/components/layout/PageContainer";
import { PasteList } from "@/components/paste/PasteList";
import { DropFilters } from "@/features/explore/components/DropFilters";
import { DropGrid } from "@/features/explore/components/DropGrid";
import { ExploreHeader } from "@/features/explore/components/ExploreHeader";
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

    return (
        <main className="py-5">
            <PageContainer className="grid gap-5 xl:grid-cols-[minmax(0,2.55fr)_minmax(360px,0.98fr)]">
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

                    {explore.loading && !explore.pastes.length ? <ExploreLoadingState /> : null}
                    {explore.error ? <ExploreErrorState /> : null}
                    {!explore.loading && !explore.error && !explore.pastes.length ? <ExploreEmptyState /> : null}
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
                            <ExplorePagination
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
            </PageContainer>
        </main>
    );
}

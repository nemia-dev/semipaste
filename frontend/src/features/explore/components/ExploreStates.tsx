export function ExploreLoadingState() {
    return <p className="rounded-lg border border-white/10 bg-[#090d18] p-6 text-sm text-slate-400">Loading drops...</p>;
}

export function ExploreErrorState() {
    return (
        <p className="rounded-lg border border-red-400/30 bg-red-500/10 p-6 text-sm text-red-200">
            Unable to load drops. Please refresh and try again.
        </p>
    );
}

export function ExploreEmptyState() {
    return (
        <p className="rounded-lg border border-white/10 bg-[#090d18] p-6 text-sm text-slate-400">
            No public drops match these filters.
        </p>
    );
}

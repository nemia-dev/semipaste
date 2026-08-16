import { FileCode2 } from "lucide-react";

export function ExploreHeader() {
    return (
        <div className="mb-5 flex items-center gap-5">
            <div className="flex size-16 shrink-0 items-center justify-center rounded-lg border border-violet-400/25 bg-violet-500/15 text-violet-300">
                <FileCode2 className="size-10" />
            </div>
            <div>
                <h1 className="text-3xl font-semibold text-white">Explore Drops</h1>
                <p className="mt-1 text-sm text-slate-400 sm:text-base">
                    Discover and share code, notes, and snippets with the community.
                </p>
            </div>
        </div>
    );
}

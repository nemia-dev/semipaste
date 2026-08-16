import { Code2, FileCode2, Hash, ThumbsUp, Users } from "lucide-react";
import type React from "react";
import { PasteTags } from "@/components/paste/PasteTags";
import type { PasteSummary } from "@/components/paste/types";
import { LanguageBadge } from "@/components/paste/LanguageBadge";

export function ExploreSidebar({
    featuredPaste,
    onTagSelect,
    popularLanguages,
    selectedTag,
    stats,
    trendingTags,
}: {
    featuredPaste: PasteSummary | null;
    onTagSelect: (tag: string) => void;
    popularLanguages: { language: string; pasteCount: number }[];
    selectedTag: string;
    stats: { contributors: number; totalLikes: number; totalPastes: number } | null;
    trendingTags: { name: string; pasteCount: number }[];
}) {
    const largestLanguageCount = popularLanguages[0]?.pasteCount ?? 1;

    return (
        <aside className="grid content-start gap-4">
            <Panel title="Trending Tags">
                {trendingTags.length ? (
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-3">
                        {trendingTags.map((tag) => (
                            <button
                                aria-pressed={selectedTag === tag.name}
                                className={`flex h-10 items-center justify-between rounded-md border px-3 text-sm transition-colors ${
                                    selectedTag === tag.name
                                        ? "border-violet-400/50 bg-violet-500/15 text-violet-200"
                                        : "border-white/10 bg-[#090d18] text-slate-300 hover:border-violet-400/35 hover:text-white"
                                }`}
                                key={tag.name}
                                onClick={() => onTagSelect(tag.name)}
                                type="button"
                            >
                                <span className="inline-flex min-w-0 items-center gap-2">
                                    <Hash className="size-4 shrink-0 text-violet-300" />
                                    <span className="truncate">{tag.name}</span>
                                </span>
                                <span className="text-xs text-slate-400">{formatCount(tag.pasteCount)}</span>
                            </button>
                        ))}
                    </div>
                ) : (
                    <EmptyPanelMessage>No active tags yet.</EmptyPanelMessage>
                )}
            </Panel>

            <Panel title="Popular Languages">
                {popularLanguages.length ? (
                    <div className="grid gap-3">
                        {popularLanguages.map((item) => (
                            <div className="grid grid-cols-[7.5rem_1fr_3rem] items-center gap-3" key={item.language}>
                                <LanguageBadge language={item.language} />
                                <span className="h-1 rounded-full bg-white/[0.06]">
                                    <span
                                        className="block h-full rounded-full bg-violet-500"
                                        style={{ width: `${(item.pasteCount / largestLanguageCount) * 100}%` }}
                                    />
                                </span>
                                <span className="text-right text-sm text-slate-300">
                                    {formatCount(item.pasteCount)}
                                </span>
                            </div>
                        ))}
                    </div>
                ) : (
                    <EmptyPanelMessage>No active languages yet.</EmptyPanelMessage>
                )}
            </Panel>

            <Panel title="Stats">
                <div className="grid grid-cols-3 gap-3">
                    <StatCard icon={<FileCode2 className="size-6" />} label="Drops" value={stats?.totalPastes ?? 0} />
                    <StatCard icon={<ThumbsUp className="size-6" />} label="Likes" success value={stats?.totalLikes ?? 0} />
                    <StatCard icon={<Users className="size-6" />} label="Contributors" value={stats?.contributors ?? 0} />
                </div>
            </Panel>

            <Panel title="Featured Drop">
                {featuredPaste ? <FeaturedDrop paste={featuredPaste} /> : <EmptyPanelMessage>No drops to feature yet.</EmptyPanelMessage>}
            </Panel>
        </aside>
    );
}

function FeaturedDrop({ paste }: { paste: PasteSummary }) {
    return (
        <article className="rounded-lg border border-white/10 bg-[#090d18] p-4">
            <div className="grid grid-cols-[3rem_1fr] gap-4">
                <span className="flex size-12 items-center justify-center rounded-lg bg-violet-500/15 text-violet-300">
                    <Code2 className="size-7" />
                </span>
                <div className="min-w-0">
                    <h3 className="truncate text-sm font-semibold text-slate-100">{paste.title}</h3>
                    <p className="mt-1 truncate text-sm text-slate-400">{paste.description}</p>
                    <PasteTags className="mt-2" tags={paste.tags} />
                </div>
            </div>
            <div className="mt-4 flex items-center justify-between gap-3 text-sm">
                <span className="truncate text-slate-300">{paste.author.name}</span>
                <span className="inline-flex shrink-0 items-center gap-1.5 text-emerald-300">
                    <ThumbsUp className="size-4" />
                    {formatCount(paste.likes)}
                </span>
            </div>
        </article>
    );
}

function Panel({ children, title }: { children: React.ReactNode; title: string }) {
    return (
        <section className="rounded-lg border border-white/10 bg-[#060a13] p-5">
            <h2 className="mb-4 text-xl font-semibold text-white">{title}</h2>
            {children}
        </section>
    );
}

function StatCard({
    icon,
    label,
    success,
    value,
}: {
    icon: React.ReactNode;
    label: string;
    success?: boolean;
    value: number;
}) {
    return (
        <div className="grid gap-2 rounded-lg border border-white/10 bg-[#090d18] p-3">
            <span
                className={`flex size-10 items-center justify-center rounded-lg ${
                    success ? "bg-emerald-500/15 text-emerald-300" : "bg-violet-500/15 text-violet-300"
                }`}
            >
                {icon}
            </span>
            <span className="block text-lg font-semibold leading-none text-white">{formatCount(value)}</span>
            <span className="text-xs text-slate-400">{label}</span>
        </div>
    );
}

function EmptyPanelMessage({ children }: { children: React.ReactNode }) {
    return <p className="text-sm text-slate-400">{children}</p>;
}

function formatCount(value: number) {
    return new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(value);
}

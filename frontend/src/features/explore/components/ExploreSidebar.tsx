import { Code2, FileCode2, Hash, ThumbsUp, Users } from "lucide-react";
import type React from "react";
import { Link } from "@tanstack/react-router";
import { LanguageBadge } from "@/components/paste/LanguageBadge";
import { PasteTags } from "@/components/paste/PasteTags";
import type { PasteSummary } from "@/components/paste/types";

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
    const largestLanguageCount = Math.max(1, ...popularLanguages.map((item) => item.pasteCount));

    return (
        <aside className="grid content-start gap-4">
            <Panel title="Trending tags">
                {trendingTags.length ? (
                    <div className="grid grid-cols-2 gap-2">
                        {trendingTags.map((tag) => (
                            <button
                                aria-pressed={selectedTag === tag.name}
                                className={`app-control flex h-10 items-center justify-between rounded-xl px-3 text-sm transition-colors hover:bg-[var(--app-surface-muted)] ${
                                    selectedTag === tag.name ? "app-accent-soft" : ""
                                }`}
                                key={tag.name}
                                onClick={() => onTagSelect(tag.name)}
                                type="button"
                            >
                                <span className="inline-flex min-w-0 items-center gap-2">
                                    <Hash className="size-4 shrink-0 text-[var(--app-primary)]" />
                                    <span className="truncate text-[var(--app-foreground)]">{tag.name}</span>
                                </span>
                                <span className="ml-2 text-xs text-[var(--app-muted)]">{formatCount(tag.pasteCount)}</span>
                            </button>
                        ))}
                    </div>
                ) : (
                    <EmptyPanelMessage>No active tags yet.</EmptyPanelMessage>
                )}
            </Panel>

            <Panel title="Popular languages">
                {popularLanguages.length ? (
                    <div className="grid gap-3">
                        {popularLanguages.map((item) => (
                            <div className="grid grid-cols-[7.5rem_1fr_3rem] items-center gap-3" key={item.language}>
                                <LanguageBadge language={item.language} />
                                <span className="h-1 rounded-full bg-[var(--app-surface-muted)]">
                                    <span
                                        className="block h-full rounded-full bg-[var(--app-primary)]"
                                        style={{ width: `${(item.pasteCount / largestLanguageCount) * 100}%` }}
                                    />
                                </span>
                                <span className="text-right text-sm text-[var(--app-muted)]">
                                    {formatCount(item.pasteCount)}
                                </span>
                            </div>
                        ))}
                    </div>
                ) : (
                    <EmptyPanelMessage>No active languages yet.</EmptyPanelMessage>
                )}
            </Panel>

            <Panel title="Quick stats">
                <div className="grid grid-cols-1 gap-3">
                    <StatCard icon={<FileCode2 className="size-4" />} label="Pastes" value={stats?.totalPastes ?? 0} />
                    <StatCard icon={<ThumbsUp className="size-4" />} label="Likes" success value={stats?.totalLikes ?? 0} />
                    <StatCard icon={<Users className="size-4" />} label="Contributors" value={stats?.contributors ?? 0} />
                </div>
            </Panel>

            <Panel title="Featured paste">
                {featuredPaste ? <FeaturedPaste paste={featuredPaste} /> : <EmptyPanelMessage>No paste to feature yet.</EmptyPanelMessage>}
            </Panel>
        </aside>
    );
}

function FeaturedPaste({ paste }: { paste: PasteSummary }) {
    return (
        <article className="app-surface-raised rounded-2xl border border-[var(--app-border)] p-4">
            <div className="grid grid-cols-[2.75rem_1fr] gap-3">
                <span className="flex size-11 items-center justify-center rounded-xl bg-[var(--app-primary-soft)] text-[var(--app-primary)]">
                    <Code2 className="size-6" />
                </span>
                <div className="min-w-0">
                    <Link
                        className="block truncate text-sm font-semibold text-[var(--app-foreground)] hover:text-[var(--app-primary)]"
                        params={{ pasteId: paste.id }}
                        to="/pastes/$pasteId"
                    >
                        {paste.title}
                    </Link>
                    <p className="mt-1 line-clamp-2 text-sm text-[var(--app-muted)]">{paste.description}</p>
                    <PasteTags className="mt-2" tags={paste.tags} />
                </div>
            </div>
            <div className="mt-4 flex items-center justify-between gap-3 text-sm">
                <span className="truncate text-[var(--app-muted)]">{paste.author.name}</span>
                <span className="inline-flex shrink-0 items-center gap-1.5 text-emerald-600 dark:text-emerald-300">
                    <ThumbsUp className="size-4" />
                    {formatCount(paste.likes)}
                </span>
            </div>
        </article>
    );
}

function Panel({ children, title }: { children: React.ReactNode; title: string }) {
    return (
        <section className="app-surface rounded-2xl border border-[var(--app-border)] p-5">
            <h2 className="mb-4 text-base font-semibold text-[var(--app-foreground)]">{title}</h2>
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
        <div className="app-surface-raised flex min-h-16 items-center gap-2.5 rounded-lg border border-[var(--app-border)] p-2.5">
            <span
                className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${
                    success ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300" : "bg-[var(--app-primary-soft)] text-[var(--app-primary)]"
                }`}
            >
                {icon}
            </span>
            <span className="min-w-0">
                <span className="block text-lg font-semibold leading-none text-[var(--app-foreground)]">{formatCount(value)}</span>
                <span className="mt-0.5 block truncate text-xs text-[var(--app-muted)]">{label}</span>
            </span>
        </div>
    );
}

function EmptyPanelMessage({ children }: { children: React.ReactNode }) {
    return <p className="text-sm text-[var(--app-muted)]">{children}</p>;
}

function formatCount(value: number) {
    return new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(value);
}

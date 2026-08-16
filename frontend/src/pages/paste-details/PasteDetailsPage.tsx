import { PasteAttachments } from "@/pages/paste-details/components/PasteAttachments";
import { PasteCodeBlock } from "@/pages/paste-details/components/PasteCodeBlock";
import { PasteHeader } from "@/pages/paste-details/components/PasteHeader";
import type React from "react";
import { Copy, Eye, FileCode2, FileText, Globe2, MessageSquare, Paperclip, Scale, Tag, ThumbsUp, UserRound, Users } from "lucide-react";

type PasteDetailsPageProps = {
    pasteId: string;
};

export const PasteDetailsPage = ({ pasteId }: PasteDetailsPageProps) => {
    return (
        <main className="mx-auto grid w-full max-w-[1880px] gap-5 px-4 py-5 sm:px-6 xl:grid-cols-[minmax(0,2.25fr)_minmax(360px,1fr)]">
            <section className="min-w-0 rounded-lg border border-cyan-400/20 bg-[#060a13] p-4 shadow-[0_0_60px_rgba(14,165,233,0.07)]">
                <PasteHeader pasteId={pasteId} />
                <PasteCodeBlock />
                <LivePreview />
                <Discussion />
            </section>

            <aside className="grid content-start gap-4">
                <DropInfo />
                <PasteAttachments />
                <RelatedDrops />
                <AuthorPanel />
            </aside>
        </main>
    );
};

function LivePreview() {
    return (
        <section className="mt-4 overflow-hidden rounded-lg border border-white/10 bg-[#070b15]">
            <div className="flex h-10 items-center justify-between border-b border-white/10 px-4">
                <h2 className="text-sm font-semibold text-slate-100">Live Preview</h2>
                <span className="text-sm font-semibold text-emerald-300">Python</span>
            </div>
            <div className="relative p-5 pr-12">
                <pre className="overflow-x-auto text-[15px] leading-6">
                    <code className="font-mono">
                        <span className="text-emerald-300">&gt;&gt;&gt;</span>
                        <span className="text-slate-200"> from __main__ </span>
                        <span className="text-pink-300">import</span>
                        <span className="text-slate-200"> fibonacci</span>
                        {"\n"}
                        <span className="text-emerald-300">&gt;&gt;&gt;</span>
                        <span className="text-slate-200"> fibonacci(</span>
                        <span className="text-emerald-300">10</span>
                        <span className="text-slate-200">)</span>
                        {"\n"}
                        <span className="text-slate-300">[0, 1, 1, 2, 3, 5, 8, 13, 21, 34]</span>
                    </code>
                </pre>
                <button
                    aria-label="Copy preview"
                    className="absolute bottom-4 right-4 text-slate-300 hover:text-white"
                    type="button"
                >
                    <Copy className="size-5" />
                </button>
            </div>
        </section>
    );
}

function Discussion() {
    const comments = [
        {
            author: "dev_hunter",
            body: "Clean and easy to understand! Thanks for sharing.",
            time: "Just now",
            avatar: "DH",
        },
        {
            author: "code_wizard",
            body: "Nice snippet! Works perfectly.",
            time: "2m ago",
            avatar: "CW",
        },
        {
            author: "algo_master",
            body: "You could also use a generator for memory efficiency.",
            time: "5m ago",
            avatar: "AM",
        },
    ];

    return (
        <section className="mt-4 overflow-hidden rounded-lg border border-white/10 bg-[#070b15]">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
                <h2 className="text-lg font-semibold text-white">Discussion (3)</h2>
                <button
                    className="inline-flex h-9 items-center gap-2 rounded-lg border border-violet-400/35 bg-violet-500/10 px-4 text-sm font-medium text-violet-200 hover:bg-violet-500/20"
                    type="button"
                >
                    <MessageSquare className="size-4" />
                    Add a comment
                </button>
            </div>
            <div className="divide-y divide-white/10">
                {comments.map((comment) => (
                    <article className="grid grid-cols-[2.5rem_1fr_auto] gap-3 px-5 py-3" key={comment.author}>
                        <span className="flex size-9 items-center justify-center rounded-full bg-violet-500/15 text-xs font-semibold text-violet-200">
                            {comment.avatar}
                        </span>
                        <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                                <h3 className="text-sm font-semibold text-slate-100">{comment.author}</h3>
                                <span className="text-sm text-slate-400">{comment.time}</span>
                            </div>
                            <p className="mt-1 text-sm text-slate-200">{comment.body}</p>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-slate-400">
                            <button className="hover:text-white" type="button">Reply</button>
                            <button aria-label={`More actions for ${comment.author}`} className="hover:text-white" type="button">
                                ...
                            </button>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}

function DropInfo() {
    const info = [
        { label: "Language", value: "Python", icon: FileCode2, accent: true },
        { label: "Created by", value: "Anonymous", icon: UserRound },
        { label: "Created", value: "Just now", icon: FileText },
        { label: "Visibility", value: "Public", icon: Globe2, accent: true },
        { label: "Attachments", value: "1 file", icon: Paperclip },
        { label: "License", value: "MIT", icon: Scale },
    ];

    return (
        <section className="rounded-lg border border-white/10 bg-[#060a13] p-5">
            <div className="mb-5 flex items-center justify-between">
                <h2 className="text-xl font-semibold text-white">Drop Info</h2>
                <button aria-label="More drop actions" className="text-slate-400 hover:text-white" type="button">
                    ...
                </button>
            </div>
            <dl className="grid gap-4 sm:grid-cols-2">
                {info.map(({ accent, icon: Icon, label, value }) => (
                    <div className="grid grid-cols-[1.5rem_1fr] gap-x-3 gap-y-1" key={label}>
                        <Icon className="row-span-2 mt-0.5 size-5 text-slate-300" />
                        <dt className="text-sm text-slate-400">{label}</dt>
                        <dd className={`text-sm font-medium ${accent ? "text-violet-300" : "text-slate-100"}`}>
                            {value}
                        </dd>
                    </div>
                ))}
                <div className="grid grid-cols-[1.5rem_1fr] gap-x-3 gap-y-3 sm:col-span-2">
                    <Tag className="mt-0.5 size-5 text-slate-300" />
                    <dt className="text-sm text-slate-400">Tags</dt>
                    <dd className="col-start-2 flex flex-wrap gap-2">
                        {["python", "algorithms", "snippet", "+1"].map((tag) => (
                            <span className="rounded-md border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-slate-200" key={tag}>
                                {tag}
                            </span>
                        ))}
                    </dd>
                </div>
            </dl>
            <div className="mt-5 grid grid-cols-3 border-t border-white/10 pt-4">
                <Metric icon={<Eye className="size-4" />} value="1.2k" tone="text-sky-300" />
                <Metric icon={<ThumbsUp className="size-5" />} value="24" tone="text-emerald-300" />
                <Metric icon={<MessageSquare className="size-5" />} value="3" tone="text-violet-300" />
            </div>
        </section>
    );
}

function Metric({ icon, tone, value }: { icon: React.ReactNode; tone: string; value: string }) {
    return (
        <span className={`inline-flex items-center justify-center gap-2 border-l border-white/10 text-sm font-semibold first:border-l-0 ${tone}`}>
            {icon}
            {value}
        </span>
    );
}

function RelatedDrops() {
    const related = [
        ["Python", "QuickSort Algorithm in Python", "856"],
        ["Python", "Binary Search in Python", "732"],
        ["JS", "Debounce Function in JavaScript", "1.2k"],
        ["Go", "HTTP Server in Go", "642"],
    ];

    return (
        <section className="rounded-lg border border-white/10 bg-[#060a13] p-5">
            <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-semibold text-white">Related Drops</h2>
                <button className="text-sm font-medium text-violet-300 hover:text-violet-200" type="button">
                    View all
                </button>
            </div>
            <div className="grid gap-3">
                {related.map(([language, title, views]) => (
                    <article className="grid grid-cols-[4rem_1fr_auto] items-center gap-3" key={title}>
                        <span className="flex h-8 items-center justify-center rounded-md border border-violet-400/25 bg-violet-500/10 px-2 text-xs font-medium text-violet-200">
                            {language}
                        </span>
                        <h3 className="truncate text-sm text-slate-100">{title}</h3>
                        <span className="inline-flex items-center gap-2 text-sm text-slate-400">
                            <Eye className="size-4" />
                            {views}
                        </span>
                    </article>
                ))}
            </div>
        </section>
    );
}

function AuthorPanel() {
    return (
        <section className="rounded-lg border border-white/10 bg-[#060a13] p-5">
            <h2 className="mb-5 text-xl font-semibold text-white">Author</h2>
            <div className="grid grid-cols-[4.5rem_1fr_auto] items-center gap-4">
                <span className="flex size-16 items-center justify-center rounded-full border border-violet-400/70 bg-violet-500/10 text-violet-300">
                    <UserRound className="size-10" />
                </span>
                <div className="min-w-0">
                    <h3 className="font-semibold text-white">Anonymous</h3>
                    <p className="mt-1 text-sm text-slate-400">Sharing code with the world.</p>
                    <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-400">
                        <span className="inline-flex items-center gap-2">
                            <FileText className="size-4" />
                            42 Pastes
                        </span>
                        <span className="inline-flex items-center gap-2">
                            <Users className="size-4" />
                            1.1k Followers
                        </span>
                    </div>
                </div>
                <button
                    className="inline-flex h-11 items-center justify-center rounded-lg border border-violet-400/35 px-5 text-sm font-medium text-violet-300 hover:bg-violet-500/10"
                    type="button"
                >
                    View profile
                </button>
            </div>
        </section>
    );
}

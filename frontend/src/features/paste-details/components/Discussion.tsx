import { MessageSquare } from "lucide-react";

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

export function Discussion() {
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
                            <button className="hover:text-white" type="button">
                                Reply
                            </button>
                            <button
                                aria-label={`More actions for ${comment.author}`}
                                className="hover:text-white"
                                type="button"
                            >
                                ...
                            </button>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}

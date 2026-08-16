import { Link } from "@tanstack/react-router";
import { Eye, ThumbsUp } from "lucide-react";

const drops = [
    { language: "JS", title: "Debounce Function in JavaScript", views: "1.2k", likes: 128, color: "border-yellow-400/40 bg-yellow-500/10 text-yellow-300" },
    { language: "PY", title: "QuickSort Algorithm in Python", views: "856", likes: 97, color: "border-sky-400/40 bg-sky-500/10 text-sky-300" },
    { language: "GO", title: "HTTP Server in Go", views: "642", likes: 76, color: "border-fuchsia-400/40 bg-fuchsia-500/10 text-fuchsia-300" },
    { language: "TS", title: "TypeScript Utility Types", views: "521", likes: 64, color: "border-orange-400/40 bg-orange-500/10 text-orange-300" },
    { language: "SH", title: "Bash Backup Script", views: "398", likes: 51, color: "border-emerald-400/40 bg-emerald-500/10 text-emerald-300" },
];

export const RecentDropsPanel = () => {
    return (
        <section className="rounded-lg border border-white/10 bg-[#060a13] p-5">
            <div className="mb-4 flex items-center justify-between gap-4">
                <h2 className="text-xl font-semibold text-white">Recent Drops</h2>
                <Link className="text-sm font-medium text-violet-300 hover:text-violet-200" to="/recent">
                    View all
                </Link>
            </div>
            <div className="divide-y divide-white/10">
                {drops.map((drop) => (
                    <article key={drop.title} className="grid grid-cols-[2.5rem_1fr_auto] items-center gap-3 py-2.5 first:pt-0 last:pb-0">
                        <span className={`flex size-10 items-center justify-center rounded-md border text-sm font-semibold ${drop.color}`}>
                            {drop.language}
                        </span>
                        <div className="min-w-0">
                            <h3 className="truncate text-sm font-medium text-slate-100">{drop.title}</h3>
                            <p className="text-xs text-slate-400">Anonymous</p>
                        </div>
                        <div className="grid grid-cols-[4rem_3.5rem] gap-3 text-sm">
                            <span className="inline-flex items-center justify-end gap-2 text-slate-400">
                                <Eye className="size-4" />
                                {drop.views}
                            </span>
                            <span className="inline-flex items-center justify-end gap-2 text-emerald-300">
                                <ThumbsUp className="size-4" />
                                {drop.likes}
                            </span>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
};

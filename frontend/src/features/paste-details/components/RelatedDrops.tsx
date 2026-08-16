import { Eye } from "lucide-react";

const related = [
    ["Python", "QuickSort Algorithm in Python", "856"],
    ["Python", "Binary Search in Python", "732"],
    ["JS", "Debounce Function in JavaScript", "1.2k"],
    ["Go", "HTTP Server in Go", "642"],
];

export function RelatedDrops() {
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

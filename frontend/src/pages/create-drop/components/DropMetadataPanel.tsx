import {
    Braces,
    FileArchive,
    FileText,
    MoreVertical,
    Tag,
    ThumbsDown,
    ThumbsUp,
    UserRound,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const tags = ["python", "algorithms", "snippet", "+1"];

const details: Array<{ label: string; value: string; Icon: LucideIcon }> = [
    { label: "Language", value: "Python", Icon: Braces },
    { label: "Created by", value: "Anonymous", Icon: UserRound },
    { label: "Created", value: "Just now", Icon: FileText },
    { label: "Attachments", value: "1 file", Icon: FileArchive },
];

export const DropMetadataPanel = () => {
    return (
        <section className="rounded-lg border border-white/10 bg-[#060a13] p-5 shadow-[0_0_40px_rgba(15,23,42,0.35)]">
            <div className="mb-5 flex items-center justify-between">
                <h2 className="text-xl font-semibold text-white">Drop Info</h2>
                <button
                    aria-label="More drop actions"
                    className="inline-flex size-8 items-center justify-center rounded-lg text-slate-400 hover:bg-white/5 hover:text-white"
                    type="button"
                >
                    <MoreVertical className="size-5" />
                </button>
            </div>

            <dl className="grid gap-4 sm:grid-cols-[1fr_auto] lg:grid-cols-[1fr_1fr]">
                {details.map(({ label, value, Icon }) => (
                    <div key={label} className="grid grid-cols-[1.5rem_1fr] gap-x-3 gap-y-1">
                        <span className="row-span-2 mt-0.5 text-slate-300">
                            <Icon className="size-5" />
                        </span>
                        <dt className="text-sm text-slate-400">{label}</dt>
                        <dd className="text-sm font-medium text-slate-100">{value}</dd>
                    </div>
                ))}
                <div className="grid grid-cols-[1.5rem_1fr] gap-x-3 gap-y-3 sm:col-span-2">
                    <Tag className="mt-0.5 size-5 text-slate-300" />
                    <dt className="text-sm text-slate-400">Tags</dt>
                    <dd className="col-start-2 flex flex-wrap gap-2">
                        {tags.map((tag) => (
                            <span
                                key={tag}
                                className="rounded-md border border-violet-400/25 bg-violet-500/10 px-3 py-1.5 text-sm text-slate-100"
                            >
                                {tag}
                            </span>
                        ))}
                    </dd>
                </div>
            </dl>

            <div className="mt-5 grid grid-cols-2 border-t border-white/10 pt-4">
                <div className="flex items-center justify-center gap-3 text-emerald-300">
                    <ThumbsUp className="size-5 fill-current" />
                    <span className="font-semibold">24</span>
                </div>
                <div className="flex items-center justify-center gap-3 border-l border-white/10 text-rose-400">
                    <ThumbsDown className="size-5 fill-current" />
                    <span className="font-semibold">2</span>
                </div>
            </div>
        </section>
    );
};

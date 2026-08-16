import type { ReactNode } from "react";
import {
    Eye,
    FileCode2,
    FileText,
    Globe2,
    MessageSquare,
    Paperclip,
    Scale,
    Tag,
    ThumbsUp,
    UserRound,
} from "lucide-react";

const info = [
    { label: "Language", value: "Python", icon: FileCode2, accent: true },
    { label: "Created by", value: "Anonymous", icon: UserRound },
    { label: "Created", value: "Just now", icon: FileText },
    { label: "Visibility", value: "Public", icon: Globe2, accent: true },
    { label: "Attachments", value: "1 file", icon: Paperclip },
    { label: "License", value: "MIT", icon: Scale },
];

const tags = ["python", "algorithms", "snippet", "+1"];

export function DropInfo() {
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
                        {tags.map((tag) => (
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

function Metric({ icon, tone, value }: { icon: ReactNode; tone: string; value: string }) {
    return (
        <span className={`inline-flex items-center justify-center gap-2 border-l border-white/10 text-sm font-semibold first:border-l-0 ${tone}`}>
            {icon}
            {value}
        </span>
    );
}

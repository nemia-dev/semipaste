import type React from "react";
import { Copy, Download, MoreHorizontal, Share2 } from "lucide-react";

export function PasteActions() {
    return (
        <div className="flex flex-wrap items-start justify-start gap-2 lg:justify-end">
            <ActionButton icon={<Copy className="size-4" />} label="Copy" />
            <ActionButton icon={<Download className="size-4" />} label="Download" />
            <ActionButton icon={<Share2 className="size-4" />} label="Share" />
            <button
                aria-label="More paste actions"
                className="inline-flex size-11 items-center justify-center rounded-lg border border-white/10 bg-[#080c16] text-slate-200 hover:bg-white/[0.06]"
                type="button"
            >
                <MoreHorizontal className="size-5" />
            </button>
        </div>
    );
}

function ActionButton({ icon, label }: { icon: React.ReactNode; label: string }) {
    return (
        <button
            className="inline-flex h-11 items-center gap-2 rounded-lg border border-white/10 bg-[#080c16] px-4 text-sm font-medium text-slate-100 hover:bg-white/[0.06]"
            type="button"
        >
            {icon}
            {label}
        </button>
    );
}

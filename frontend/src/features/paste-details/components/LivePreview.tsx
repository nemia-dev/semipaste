import { Copy } from "lucide-react";

export function LivePreview() {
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

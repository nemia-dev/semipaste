import { Braces, ChevronDown, Copy, Expand } from "lucide-react";
import { cn } from "@/lib/utils";

const codeLines = [
    { number: 1, content: "def fibonacci(n: int) -> list[int]:", tone: "text-slate-200" },
    {
        number: 2,
        content: '    """Return a list containing the first n Fibonacci numbers."""',
        tone: "text-orange-300",
    },
    { number: 3, content: "    if n <= 0:", tone: "text-pink-300" },
    { number: 4, content: "        return []", tone: "text-violet-300" },
    { number: 5, content: "    if n == 1:", tone: "text-pink-300" },
    { number: 6, content: "        return [0]", tone: "text-violet-300" },
    { number: 7, content: "    seq = [0, 1]", tone: "text-slate-200" },
    { number: 8, content: "    for _ in range(2, n):", tone: "text-pink-300" },
    { number: 9, content: "        seq.append(seq[-1] + seq[-2])", tone: "text-cyan-300" },
    { number: 10, content: "    return seq", tone: "text-pink-300" },
    { number: 11, content: "", tone: "text-slate-400" },
    { number: 12, content: "# Example usage", tone: "text-emerald-400" },
    {
        number: 13,
        content: "print(fibonacci(10))  # Output: [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]",
        tone: "text-slate-200",
    },
];

export function PasteCodeBlock() {
    return (
        <section className="overflow-hidden rounded-lg border border-white/10 bg-[#050811]">
            <div className="flex h-12 flex-wrap items-center justify-between gap-3 border-b border-white/10 px-3 sm:px-4">
                <div className="flex min-w-0 items-center gap-3">
                    <button className="inline-flex h-8 items-center gap-2 rounded-md border border-white/10 bg-white/[0.03] px-3 text-sm text-slate-100" type="button">
                        <Braces className="size-4 text-yellow-300" />
                        Python
                        <ChevronDown className="size-4 text-slate-400" />
                    </button>
                    <span className="text-slate-600">.</span>
                    <span className="truncate text-sm text-slate-400">fibonacci.py</span>
                </div>
                <div className="flex items-center gap-4">
                    <button className="inline-flex h-8 items-center gap-2 rounded-md border border-white/10 bg-white/[0.03] px-3 text-sm text-slate-100 hover:bg-white/[0.06]" type="button">
                        <Copy className="size-4" />
                        Copy code
                    </button>
                    <div className="flex items-center gap-3 text-sm text-slate-300">
                        <span>Wrap</span>
                        <span className="relative h-5 w-9 rounded-full bg-violet-600 shadow-[0_0_14px_rgba(168,85,247,0.35)]">
                            <span className="absolute right-0.5 top-0.5 size-4 rounded-full bg-white" />
                        </span>
                    </div>
                    <Expand className="size-4 text-slate-300" />
                </div>
            </div>
            <pre className="max-h-[520px] min-h-[330px] overflow-auto px-0 py-4 text-[16px] leading-7">
                <code>
                    {codeLines.map((line) => (
                        <span className="grid grid-cols-[4.5rem_1fr]" key={line.number}>
                            <span className="select-none border-r border-white/10 pr-5 text-right text-slate-500">
                                {line.number}
                            </span>
                            <span className={cn("pl-6 font-mono", line.tone)}>{line.content || " "}</span>
                        </span>
                    ))}
                </code>
            </pre>
        </section>
    );
}

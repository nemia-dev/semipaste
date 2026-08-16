import { Textarea } from "@/components/ui/textarea";

type CodeEditorProps = {
    languageLabel: string;
    onChange: (value: string) => void;
    value: string;
};

export function CodeEditor({ languageLabel, onChange, value }: CodeEditorProps) {
    return (
        <div className="overflow-hidden rounded-lg border border-white/10 bg-[#050811]">
            <div className="flex h-11 items-center border-b border-white/10 px-4 text-sm text-slate-300">
                {languageLabel || "Plain text"}
            </div>
            <Textarea
                aria-label="Code"
                className="min-h-85 resize-y rounded-none border-0 bg-transparent px-4 py-4 font-mono text-[14px] leading-6 text-slate-100 focus-visible:ring-0"
                onChange={(event) => onChange(event.target.value)}
                placeholder="Paste or write your code here..."
                spellCheck={false}
                value={value}
            />
        </div>
    );
}

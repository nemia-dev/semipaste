import { Plus, Sparkle, X } from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/ui/input";

type TagInputProps = {
    onAdd: (tag: string) => void;
    onRemove: (tag: string) => void;
    tags: string[];
};

export function TagInput({ onAdd, onRemove, tags }: TagInputProps) {
    const [value, setValue] = useState("");

    function submitTag() {
        onAdd(value);
        setValue("");
    }

    return (
        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-white/10 bg-[#080c16] p-2">
            {tags.map((tag) => (
                <span
                    key={tag}
                    className="inline-flex h-8 items-center gap-1.5 rounded-md border border-violet-400/25 bg-violet-500/10 px-2.5 text-sm text-slate-100"
                >
                    <Sparkle className="size-3.5 text-violet-300" />
                    {tag}
                    <button
                        aria-label={`Remove ${tag} tag`}
                        className="ml-1 text-slate-400 hover:text-white"
                        onClick={() => onRemove(tag)}
                        type="button"
                    >
                        <X className="size-3.5" />
                    </button>
                </span>
            ))}
            <Input
                aria-label="New tag"
                className="h-8 min-w-30 flex-1 border-0 bg-transparent px-1 text-sm text-slate-100 focus-visible:ring-0"
                onChange={(event) => setValue(event.target.value)}
                onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === ",") {
                        event.preventDefault();
                        submitTag();
                    }
                }}
                placeholder={tags.length ? "Add another tag" : "Type a tag and press Enter"}
                value={value}
            />
            <button
                aria-label="Add tag"
                className="inline-flex size-8 items-center justify-center rounded-md border border-white/10 text-slate-300 transition-colors hover:border-violet-400/40 hover:text-violet-200"
                onClick={submitTag}
                type="button"
            >
                <Plus className="size-4" />
            </button>
        </div>
    );
}

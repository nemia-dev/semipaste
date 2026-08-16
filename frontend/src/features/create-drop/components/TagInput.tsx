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
        <div className="app-control flex flex-wrap items-center gap-2 rounded-xl p-2">
            {tags.map((tag) => (
                <span
                    key={tag}
                    className="app-accent-soft inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-sm"
                >
                    <Sparkle className="size-3.5 text-[var(--app-primary)]" />
                    {tag}
                    <button
                        aria-label={`Remove ${tag} tag`}
                        className="ml-1 text-[var(--app-muted)] hover:text-[var(--app-foreground)]"
                        onClick={() => onRemove(tag)}
                        type="button"
                    >
                        <X className="size-3.5" />
                    </button>
                </span>
            ))}
            <Input
                aria-label="New tag"
                className="app-text h-8 min-w-30 flex-1 border-0 bg-transparent px-1 text-sm focus-visible:ring-0"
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
                className="inline-flex size-8 items-center justify-center rounded-lg border border-[var(--app-border)] text-[var(--app-muted)] transition-colors hover:border-[var(--app-primary-border)] hover:text-[var(--app-primary)]"
                onClick={submitTag}
                type="button"
            >
                <Plus className="size-4" />
            </button>
        </div>
    );
}

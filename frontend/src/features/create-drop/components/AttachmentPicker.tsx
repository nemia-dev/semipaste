import { FileIcon, UploadCloud, X } from "lucide-react";
import { useRef } from "react";

type AttachmentPickerProps = {
    attachments: File[];
    onAdd: (files: FileList | File[]) => void;
    onRemove: (index: number) => void;
};

function formatFileSize(bytes: number) {
    if (bytes < 1024 * 1024) {
        return `${Math.max(1, Math.round(bytes / 1024))} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function AttachmentPicker({ attachments, onAdd, onRemove }: AttachmentPickerProps) {
    const inputRef = useRef<HTMLInputElement>(null);

    return (
        <div className="grid gap-3">
            <input
                accept="image/*"
                className="sr-only"
                multiple
                onChange={(event) => {
                    if (event.target.files) {
                        onAdd(event.target.files);
                    }
                    event.target.value = "";
                }}
                ref={inputRef}
                type="file"
            />
            <button
                className="app-control flex min-h-24 items-center justify-center rounded-2xl border-dashed px-4 text-sm text-[var(--app-muted)] transition-colors hover:border-[var(--app-primary-border)] hover:text-[var(--app-foreground)]"
                onClick={() => inputRef.current?.click()}
                type="button"
            >
                <UploadCloud className="mr-3 size-6 text-[var(--app-primary)]" />
                <span>
                    <span className="text-[var(--app-primary)]">Browse images</span> to attach
                    <span className="block text-xs text-[var(--app-muted)]">Up to 5 images, 10 MB each</span>
                </span>
            </button>
            {attachments.length ? (
                <ul className="grid gap-2" aria-label="Selected attachments">
                    {attachments.map((file, index) => (
                        <li
                            className="app-control flex items-center justify-between rounded-xl px-3 py-2.5"
                            key={`${file.name}-${file.lastModified}-${index}`}
                        >
                            <div className="flex min-w-0 items-center gap-3">
                                <FileIcon className="size-5 shrink-0 text-[var(--app-primary)]" />
                                <div className="min-w-0">
                                    <p className="app-text truncate text-sm font-medium">{file.name}</p>
                                    <p className="text-xs text-[var(--app-muted)]">{formatFileSize(file.size)}</p>
                                </div>
                            </div>
                            <button
                                aria-label={`Remove ${file.name}`}
                                className="ml-3 text-[var(--app-muted)] hover:text-[var(--app-foreground)]"
                                onClick={() => onRemove(index)}
                                type="button"
                            >
                                <X className="size-4" />
                            </button>
                        </li>
                    ))}
                </ul>
            ) : null}
        </div>
    );
}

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
                className="flex min-h-24 items-center justify-center rounded-lg border border-dashed border-white/18 bg-[#080c16] px-4 text-sm text-slate-300 transition-colors hover:border-violet-400/45 hover:text-slate-100"
                onClick={() => inputRef.current?.click()}
                type="button"
            >
                <UploadCloud className="mr-3 size-6 text-slate-300" />
                <span>
                    <span className="text-violet-300">Browse images</span> to attach
                    <span className="block text-xs text-slate-500">Up to 5 images, 10 MB each</span>
                </span>
            </button>
            {attachments.length ? (
                <ul className="grid gap-2" aria-label="Selected attachments">
                    {attachments.map((file, index) => (
                        <li
                            className="flex items-center justify-between rounded-lg border border-white/10 bg-[#080c16] px-3 py-2.5"
                            key={`${file.name}-${file.lastModified}-${index}`}
                        >
                            <div className="flex min-w-0 items-center gap-3">
                                <FileIcon className="size-5 shrink-0 text-slate-300" />
                                <div className="min-w-0">
                                    <p className="truncate text-sm font-medium text-slate-100">{file.name}</p>
                                    <p className="text-xs text-slate-500">{formatFileSize(file.size)}</p>
                                </div>
                            </div>
                            <button
                                aria-label={`Remove ${file.name}`}
                                className="ml-3 text-slate-400 hover:text-white"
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

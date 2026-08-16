import { FilePlus2, Save, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { AttachmentPicker } from "@/features/create-drop/components/AttachmentPicker";
import { CodeEditor } from "@/features/create-drop/components/CodeEditor";
import { DropFormField } from "@/features/create-drop/components/DropFormField";
import { TagInput } from "@/features/create-drop/components/TagInput";
import { VisibilityToggle } from "@/features/create-drop/components/VisibilityToggle";
import { useCreateDrop } from "@/features/create-drop/hooks/useCreateDrop";

export function DropComposer() {
    const {
        addAttachments,
        addTag,
        attachments,
        clear,
        code,
        description,
        isCreating,
        language,
        languages,
        languagesError,
        languagesLoading,
        removeAttachment,
        removeTag,
        status,
        submit,
        tags,
        title,
        updateField,
        visibility,
    } = useCreateDrop();
    const selectedLanguage = languages.find((item) => item.value === language)?.label ?? "Plain text";

    return (
        <section className="w-full rounded-lg border border-cyan-400/30 bg-[#060a13] p-5 shadow-[0_0_60px_rgba(14,165,233,0.08)] sm:p-6">
            <div className="mb-6 flex items-start gap-4">
                <FilePlus2 className="mt-1 size-10 shrink-0 text-violet-400" />
                <div>
                    <h1 className="text-2xl font-semibold text-white">Create Drop</h1>
                    <p className="mt-1 text-base text-slate-400">Share code and image attachments.</p>
                </div>
            </div>

            <form
                className="grid gap-4"
                onSubmit={(event) => {
                    event.preventDefault();
                    void submit();
                }}
            >
                <div className="grid gap-4 md:grid-cols-2">
                    <DropFormField label="Title">
                        <Input
                            className="h-11 border-white/10 bg-[#080c16] text-slate-100 placeholder:text-slate-500"
                            maxLength={50}
                            onChange={(event) => updateField("title", event.target.value)}
                            placeholder="A concise title"
                            required
                            value={title}
                        />
                    </DropFormField>
                    <DropFormField label="Attachment description" optional>
                        <Textarea
                            className="min-h-11 resize-none border-white/10 bg-[#080c16] text-slate-100 placeholder:text-slate-500"
                            onChange={(event) => updateField("description", event.target.value)}
                            placeholder="Optional description for uploaded attachments"
                            value={description}
                        />
                    </DropFormField>
                </div>

                <DropFormField label="Tags" optional>
                    <TagInput onAdd={addTag} onRemove={removeTag} tags={tags} />
                </DropFormField>

                <div className="grid gap-4 md:grid-cols-2">
                    <DropFormField label="Language">
                        <Select
                            disabled={languagesLoading || Boolean(languagesError)}
                            onValueChange={(value) => value && updateField("language", value)}
                            value={language}
                        >
                            <SelectTrigger className="h-11 w-full border-white/10 bg-[#080c16] px-3 text-slate-100">
                                <SelectValue placeholder={languagesLoading ? "Loading languages..." : "Select language"} />
                            </SelectTrigger>
                            <SelectContent className="border-white/10 bg-[#101622] text-slate-100">
                                {languages.map((item) => (
                                    <SelectItem key={item.value} value={item.value}>
                                        {item.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        {languagesError ? (
                            <p className="mt-1 text-xs text-rose-300">Could not load languages from the API.</p>
                        ) : null}
                    </DropFormField>
                    <DropFormField label="Visibility">
                        <VisibilityToggle value={visibility} onChange={(value) => updateField("visibility", value)} />
                        <p className="mt-1 text-xs text-slate-500">Unlisted drops are hidden from the public feed.</p>
                    </DropFormField>
                </div>

                <DropFormField label="Attachments" optional>
                    <AttachmentPicker
                        attachments={attachments}
                        onAdd={addAttachments}
                        onRemove={removeAttachment}
                    />
                </DropFormField>

                <DropFormField label="Code">
                    <CodeEditor languageLabel={selectedLanguage} onChange={(value) => updateField("code", value)} value={code} />
                </DropFormField>

                {status ? (
                    <p aria-live="polite" className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-slate-200">
                        {status}
                    </p>
                ) : null}

                <div className="flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center">
                    <Button
                        className="h-11 border-violet-400/70 bg-violet-500/10 px-5 text-violet-200 hover:bg-violet-500/20"
                        disabled={isCreating || languagesLoading || Boolean(languagesError)}
                        type="submit"
                        variant="outline"
                    >
                        <Save className="size-5" />
                        {isCreating ? "Creating..." : "Create Drop"}
                    </Button>
                    <Button
                        className="h-11 border-rose-500/60 bg-rose-500/10 px-5 text-rose-300 hover:bg-rose-500/20 sm:ml-auto"
                        disabled={isCreating}
                        onClick={clear}
                        type="button"
                        variant="outline"
                    >
                        <Trash2 className="size-4" />
                        Clear
                    </Button>
                </div>
            </form>
        </section>
    );
}

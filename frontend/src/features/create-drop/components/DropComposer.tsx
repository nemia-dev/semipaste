import { Save, Trash2 } from "lucide-react";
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
    const languageOptions = languages.length ? languages : [{ label: "Plain Text", value: "text" }];

    return (
        <section className="app-surface w-full rounded-3xl border border-[var(--app-border)] p-4 shadow-[0_20px_60px_rgb(15_23_42/0.08)] sm:p-7">
            <header className="mb-7 border-b border-[var(--app-border)] pb-5">
                <h1 className="text-2xl font-semibold tracking-tight text-[var(--app-foreground)]">Create paste</h1>
            </header>

            <form
                onSubmit={(event) => {
                    event.preventDefault();
                    void submit();
                }}
            >
                <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_360px]">
                    <div className="min-w-0">
                        <div className="mb-4">
                            <h2 className="text-base font-semibold text-[var(--app-foreground)]">Code</h2>
                        </div>

                        <DropFormField label="Language">
                            <Select
                                disabled={languagesLoading || Boolean(languagesError)}
                                items={languageOptions}
                                onValueChange={(value) => value && updateField("language", value)}
                                value={language}
                            >
                                <SelectTrigger className="app-control h-11 w-full px-3">
                                    <SelectValue>
                                        {(selectedValue) =>
                                            languageOptions.find((item) => item.value === selectedValue)?.label ??
                                            (languagesLoading ? "Loading languages..." : "Select language")
                                        }
                                    </SelectValue>
                                </SelectTrigger>
                                <SelectContent className="app-surface-raised border-[var(--app-border)]">
                                    {languageOptions.map((item) => (
                                        <SelectItem key={item.value} value={item.value}>
                                            {item.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            {languagesError ? (
                                <p className="mt-1 text-xs text-rose-500 dark:text-rose-300">
                                    Could not load languages from the API.
                                </p>
                            ) : null}
                        </DropFormField>

                        <div className="mt-5">
                            <CodeEditor
                                language={language}
                                languageLabel={selectedLanguage}
                                onChange={(value) => updateField("code", value)}
                                value={code}
                            />
                        </div>
                    </div>

                    <aside className="grid content-start gap-5 border-t border-[var(--app-border)] pt-7 xl:border-l xl:border-t-0 xl:pl-8 xl:pt-0">
                        <div>
                            <h2 className="text-base font-semibold text-[var(--app-foreground)]">Settings</h2>
                        </div>

                        <DropFormField label="Title">
                            <Input
                                className="app-control h-11 placeholder:text-[var(--app-muted)]"
                                maxLength={50}
                                onChange={(event) => updateField("title", event.target.value)}
                                placeholder="A concise title"
                                required
                                value={title}
                            />
                        </DropFormField>

                        <DropFormField label="Description" optional>
                            <Textarea
                                className="app-control min-h-24 resize-y placeholder:text-[var(--app-muted)]"
                                onChange={(event) => updateField("description", event.target.value)}
                                placeholder="Add some context"
                                value={description}
                            />
                        </DropFormField>

                        <DropFormField label="Tags" optional>
                            <TagInput onAdd={addTag} onRemove={removeTag} tags={tags} />
                        </DropFormField>

                        <DropFormField label="Visibility">
                            <VisibilityToggle value={visibility} onChange={(value) => updateField("visibility", value)} />
                            <p className="mt-1 text-xs text-[var(--app-muted)]">
                                Unlisted pastes are hidden from the public feed.
                            </p>
                        </DropFormField>

                        <DropFormField label="Attachments" optional>
                            <AttachmentPicker
                                attachments={attachments}
                                onAdd={addAttachments}
                                onRemove={removeAttachment}
                            />
                        </DropFormField>

                        {status ? (
                            <p aria-live="polite" className="app-surface-muted rounded-xl border border-[var(--app-border)] px-3 py-2 text-sm">
                                {status}
                            </p>
                        ) : null}

                        <div className="flex flex-col gap-3 border-t border-[var(--app-border)] pt-5">
                            <Button
                                className="h-10 w-full border-[var(--app-border)] bg-transparent px-5 text-[var(--app-muted)] hover:bg-[var(--app-surface-muted)] hover:text-[var(--app-foreground)]"
                                disabled={isCreating}
                                onClick={clear}
                                type="button"
                                variant="outline"
                            >
                                <Trash2 className="size-4" />
                                Cancel
                            </Button>
                            <Button
                                className="h-11 w-full border-[var(--app-primary-border)] bg-[var(--app-primary)] px-5 text-[var(--app-primary-foreground)] shadow-[0_10px_24px_var(--app-primary-shadow)] hover:brightness-110"
                                disabled={isCreating || languagesLoading}
                                type="submit"
                                variant="default"
                            >
                                <Save className="size-5" />
                                {isCreating ? "Creating..." : "Create paste"}
                            </Button>
                        </div>
                    </aside>
                </div>
            </form>
        </section>
    );
}

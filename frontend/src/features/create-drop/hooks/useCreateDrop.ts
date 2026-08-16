import { useMutation, useQuery } from "@apollo/client";
import { useState } from "react";
import {
    AddAttachmentDocument,
    CreatePasteDocument,
    LanguagesDocument,
} from "@/graphql/generated";

const MAX_ATTACHMENTS = 5;
const MAX_ATTACHMENT_SIZE = 10 * 1024 * 1024;

export type DropVisibility = "public" | "unlisted";

type DropFormState = {
    title: string;
    description: string;
    code: string;
    language: string;
    visibility: DropVisibility;
    tags: string[];
    attachments: File[];
};

const initialFormState: DropFormState = {
    title: "",
    description: "",
    code: "",
    language: "text",
    visibility: "public",
    tags: [],
    attachments: [],
};

export function useCreateDrop() {
    const [form, setForm] = useState<DropFormState>(initialFormState);
    const [status, setStatus] = useState<string | null>(null);
    const { data, loading: languagesLoading, error: languagesError } = useQuery(LanguagesDocument);
    const [createPaste, { loading: isCreating }] = useMutation(CreatePasteDocument);
    const [addAttachment] = useMutation(AddAttachmentDocument);

    const languages = Array.from(
        new Map((data?.languages ?? []).map((item) => [item.value, item])).values(),
    );

    function updateField<Key extends keyof Omit<DropFormState, "tags" | "attachments">>(
        field: Key,
        value: DropFormState[Key],
    ) {
        setForm((current) => ({ ...current, [field]: value }));
        setStatus(null);
    }

    function addTag(value: string) {
        const tag = value.trim().toLowerCase();

        if (!tag || form.tags.includes(tag)) {
            return;
        }

        setForm((current) => ({ ...current, tags: [...current.tags, tag] }));
        setStatus(null);
    }

    function removeTag(tag: string) {
        setForm((current) => ({ ...current, tags: current.tags.filter((item) => item !== tag) }));
    }

    function addAttachments(files: FileList | File[]) {
        const selected = Array.from(files);
        const availableSlots = MAX_ATTACHMENTS - form.attachments.length;
        const validFiles = selected.filter((file) => file.size <= MAX_ATTACHMENT_SIZE).slice(0, availableSlots);

        if (validFiles.length !== selected.length) {
            setStatus(`Only ${MAX_ATTACHMENTS} files up to 10 MB each can be attached.`);
        }

        if (validFiles.length) {
            setForm((current) => ({ ...current, attachments: [...current.attachments, ...validFiles] }));
        }
    }

    function removeAttachment(index: number) {
        setForm((current) => ({
            ...current,
            attachments: current.attachments.filter((_, attachmentIndex) => attachmentIndex !== index),
        }));
    }

    function clear() {
        setForm(initialFormState);
        setStatus(null);
    }

    async function submit() {
        setStatus(null);

        try {
            const response = await createPaste({
                variables: {
                    dataInput: {
                        title: form.title,
                        text: form.code,
                        language: form.language,
                        visible: form.visibility === "public",
                        expireAfter: "NEVER",
                        tags: form.tags,
                    },
                },
            });
            const result = response.data?.createPaste;

            if (result?.__typename !== "PasteCreated") {
                setStatus(result?.message ?? "The drop could not be created.");
                return;
            }

            const attachmentResults = await Promise.all(
                form.attachments.map(async (file) => {
                    const response = await addAttachment({
                        variables: {
                            input: {
                                token: result.attachmentToken,
                                description: form.description,
                                image: file,
                            },
                        },
                    });

                    return response.data?.addAttachment;
                }),
            );
            const failedUploads = attachmentResults.filter(
                (upload) => upload?.__typename !== "AttachmentUploaded",
            );

            setForm((current) => ({ ...initialFormState, language: current.language }));
            setStatus(
                failedUploads.length
                    ? `Drop created, but ${failedUploads.length} attachment upload(s) failed.`
                    : `Drop “${result.paste.title}” created successfully.`,
            );
        } catch {
            setStatus("Unable to create the drop. Please try again.");
        }
    }

    return {
        ...form,
        addAttachments,
        addTag,
        clear,
        isCreating,
        languages,
        languagesError,
        languagesLoading,
        removeAttachment,
        removeTag,
        status,
        submit,
        updateField,
    };
}

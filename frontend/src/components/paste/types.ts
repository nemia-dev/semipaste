import type { LucideIcon } from "lucide-react";

export type PasteVisibility = "Public" | "Unlisted" | "Private";

export type PasteSummary = {
    id: string;
    title: string;
    description: string;
    language: string;
    author: {
        name: string;
        avatar?: string;
        anonymous?: boolean;
    };
    createdAt: string;
    likes: number;
    isRated: boolean;
    ratingValue?: number | null;
    visibility: PasteVisibility;
    tags: string[];
    extraTagCount?: number;
};

export type LanguageMeta = {
    className: string;
    Icon?: LucideIcon;
    shortLabel: string;
};

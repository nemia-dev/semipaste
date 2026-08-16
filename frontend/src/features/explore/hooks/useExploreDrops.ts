import { useMutation, useQuery } from "@apollo/client";
import { useDeferredValue, useState } from "react";
import {
    ExplorePastesDocument,
    LanguagesDocument,
    RatePasteDocument,
    RemovePasteRatingDocument,
    type ExplorePastesQuery,
    type PasteFeedMode,
    type PasteFeedPeriod,
} from "@/graphql/generated";
import type { PasteSummary } from "@/components/paste/types";

const PAGE_SIZE = 12;

type ExplorePaste = ExplorePastesQuery["explorePastes"]["pastes"][number];

export type ExploreView = "grid" | "list";

export function useExploreDrops() {
    const [language, setLanguage] = useState("");
    const [mode, setMode] = useState<PasteFeedMode>("LATEST");
    const [page, setPage] = useState(1);
    const [period, setPeriod] = useState<PasteFeedPeriod>("ALL");
    const [ratingError, setRatingError] = useState<string | null>(null);
    const [search, setSearch] = useState("");
    const [tag, setTag] = useState("");
    const [view, setView] = useState<ExploreView>("list");
    const deferredSearch = useDeferredValue(search);
    const { data: languagesData } = useQuery(LanguagesDocument);
    const { data, error, loading, refetch } = useQuery(ExplorePastesDocument, {
        fetchPolicy: "cache-and-network",
        variables: {
            language: language || null,
            mode,
            page,
            pageSize: PAGE_SIZE,
            period,
            search: deferredSearch.trim() || null,
            tag: tag || null,
        },
    });
    const [ratePaste, { loading: isRating }] = useMutation(RatePasteDocument);
    const [removePasteRating, { loading: isRemovingRating }] = useMutation(RemovePasteRatingDocument);

    const explore = data?.explorePastes;
    const languages = Array.from(
        new Map((languagesData?.languages ?? []).map((item) => [item.value, item])).values(),
    );

    function updateLanguage(value: string) {
        setLanguage(value);
        setPage(1);
    }

    function updateTag(value: string) {
        setTag(value);
        setPage(1);
    }

    function updateSearch(value: string) {
        setSearch(value);
        setPage(1);
    }

    function updateMode(value: PasteFeedMode) {
        setMode(value);
        setPage(1);
    }

    function updatePeriod(value: PasteFeedPeriod) {
        setPeriod(value);
        setPage(1);
    }

    function selectTrendingTag(value: string) {
        updateTag(tag === value ? "" : value);
    }

    async function toggleLike(paste: PasteSummary) {
        setRatingError(null);

        try {
            if (paste.isRated && paste.ratingValue === 1) {
                const response = await removePasteRating({
                    variables: { dataInput: { pasteId: Number(paste.id) } },
                });
                const result = response.data?.removePasteRating;

                if (result?.__typename !== "PasteRatingRemoved") {
                    setRatingError(result?.message ?? "Unable to remove the like.");
                    return;
                }
            } else {
                const response = await ratePaste({
                    variables: { dataInput: { pasteId: Number(paste.id), value: "LIKE" } },
                });
                const result = response.data?.ratePaste;

                if (result?.__typename !== "PasteRated") {
                    setRatingError(result?.message ?? "Unable to rate the drop.");
                    return;
                }
            }

            await refetch();
        } catch {
            setRatingError("Unable to update the rating. Please try again.");
        }
    }

    return {
        error,
        featuredPaste: explore?.featuredPaste ? toPasteSummary(explore.featuredPaste) : null,
        isRating: isRating || isRemovingRating,
        language,
        languages,
        loading,
        mode,
        page: explore?.page ?? page,
        pastes: explore?.pastes.map(toPasteSummary) ?? [],
        period,
        popularLanguages: explore?.popularLanguages ?? [],
        ratingError,
        search,
        setMode: updateMode,
        setPage,
        setPeriod: updatePeriod,
        setView,
        selectTrendingTag,
        stats: explore?.stats ?? null,
        tag,
        toggleLike,
        trendingTags: explore?.trendingTags ?? [],
        updateSearch,
        updateLanguage,
        updateTag,
        view,
        totalCount: explore?.totalCount ?? 0,
        totalPages: explore?.totalPages ?? 1,
    };
}

function toPasteSummary(paste: ExplorePaste): PasteSummary {
    return {
        author: paste.author
            ? { avatar: paste.author.username.slice(0, 2).toUpperCase(), name: paste.author.username }
            : { anonymous: true, name: "Anonymous" },
        createdAt: formatRelativeDate(paste.createdAt),
        description: paste.text.replace(/\s+/g, " ").trim() || "No description provided.",
        id: paste.id,
        isRated: paste.ratingStatus.isRated,
        language: paste.language,
        likes: paste.ratingStatus.likes,
        ratingValue: paste.ratingStatus.value,
        tags: paste.tags.map((item) => item.name),
        title: paste.title,
        visibility: paste.visible ? "Public" : "Unlisted",
    };
}

function formatRelativeDate(value: unknown) {
    const date = new Date(String(value));
    const elapsedSeconds = Math.max(0, Math.floor((Date.now() - date.getTime()) / 1000));

    if (elapsedSeconds < 60) return "Just now";
    if (elapsedSeconds < 3600) return `${Math.floor(elapsedSeconds / 60)}m ago`;
    if (elapsedSeconds < 86400) return `${Math.floor(elapsedSeconds / 3600)}h ago`;
    if (elapsedSeconds < 604800) return `${Math.floor(elapsedSeconds / 86400)}d ago`;

    return date.toLocaleDateString();
}

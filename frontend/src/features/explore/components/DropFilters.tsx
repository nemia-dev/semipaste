import { Grid2X2, List, SlidersHorizontal, Tag } from "lucide-react";
import type React from "react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import type { Language } from "@/graphql/schema-types";
import type { PasteFeedMode, PasteFeedPeriod } from "@/graphql/generated";
import { cn } from "@/lib/utils";
import { DropSortSelect } from "@/features/explore/components/DropSortSelect";
import { ExploreSearch } from "@/features/explore/components/ExploreSearch";
import type { ExploreView } from "@/features/explore/hooks/useExploreDrops";

export function DropFilters({
    languages,
    mode,
    onLanguageChange,
    onModeChange,
    onPeriodChange,
    onSearch,
    onTagChange,
    onViewChange,
    period,
    search,
    selectedLanguage,
    selectedTag,
    tags,
    totalCount,
    view,
}: {
    languages: Language[];
    mode: PasteFeedMode;
    onLanguageChange: (value: string) => void;
    onModeChange: (value: PasteFeedMode) => void;
    onPeriodChange: (value: PasteFeedPeriod) => void;
    onSearch: (value: string) => void;
    onTagChange: (value: string) => void;
    onViewChange: (value: ExploreView) => void;
    period: PasteFeedPeriod;
    search: string;
    selectedLanguage: string;
    selectedTag: string;
    tags: { name: string }[];
    totalCount: number;
    view: ExploreView;
}) {
    const languageOptions = [
        { label: "All languages", value: "__all__" },
        ...languages.map((language) => ({ label: language.label, value: language.value })),
    ];
    const tagOptions = [
        { label: "All tags", value: "__all__" },
        ...tags.map((item) => ({ label: `#${item.name}`, value: item.name })),
        ...(selectedTag && !tags.some((item) => item.name === selectedTag)
            ? [{ label: `#${selectedTag}`, value: selectedTag }]
            : []),
    ];
    const periodOptions = [
        { label: "All time", value: "ALL" },
        { label: "Today", value: "TODAY" },
        { label: "This week", value: "WEEK" },
        { label: "This month", value: "MONTH" },
        { label: "This year", value: "YEAR" },
    ];

    return (
        <div className="app-surface-raised rounded-2xl border border-[var(--app-border)] p-3 sm:p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <p className="text-sm font-semibold text-[var(--app-foreground)]">Filter pastes</p>
                    <p className="mt-1 text-xs text-[var(--app-muted)]">
                        {formatCount(totalCount)} matching public pastes
                    </p>
                </div>
                <div className="flex items-center gap-2 self-start sm:self-auto" aria-label="View mode">
                    <ViewButton
                        active={view === "list"}
                        icon={<List className="size-4" />}
                        label="List"
                        onClick={() => onViewChange("list")}
                    />
                    <ViewButton
                        active={view === "grid"}
                        icon={<Grid2X2 className="size-4" />}
                        label="Grid"
                        onClick={() => onViewChange("grid")}
                    />
                </div>
            </div>

            <div className="grid gap-3 pt-4 md:grid-cols-2 xl:grid-cols-4">
                <FilterSelect
                    icon={<SlidersHorizontal className="size-4 shrink-0 text-[var(--app-primary)]" />}
                    label="Language"
                    onValueChange={onLanguageChange}
                    options={languageOptions}
                    placeholder="All languages"
                    value={selectedLanguage}
                />

                <FilterSelect
                    icon={<Tag className="size-4 shrink-0 text-[var(--app-primary)]" />}
                    label="Tag"
                    onValueChange={onTagChange}
                    options={tagOptions}
                    placeholder="All tags"
                    value={selectedTag}
                />

                <DropSortSelect onValueChange={onModeChange} value={mode} />

                <FilterSelect
                    label="Time range"
                    onValueChange={(value) => onPeriodChange(value as PasteFeedPeriod)}
                    options={periodOptions}
                    placeholder="All time"
                    value={period}
                />
            </div>
            <div className="mt-4">
                <ExploreSearch onChange={onSearch} value={search} />
            </div>
        </div>
    );
}

function FilterSelect({
    icon,
    label,
    onValueChange,
    options,
    placeholder,
    value,
}: {
    icon?: React.ReactNode;
    label: string;
    onValueChange: (value: string) => void;
    options: { label: string; value: string }[];
    placeholder: string;
    value: string;
}) {
    return (
        <label className="block">
            <span className="mb-2 block text-xs font-medium text-[var(--app-muted)]">{label}</span>
            <Select
                items={options}
                onValueChange={(nextValue) => onValueChange(nextValue === "__all__" ? "" : nextValue ?? "")}
                value={value || "__all__"}
            >
                <SelectTrigger className="app-control h-11 w-full px-3">
                    <span className="inline-flex min-w-0 items-center gap-2">
                        {icon}
                        <SelectValue>
                            {(selectedValue) =>
                                options.find((option) => option.value === selectedValue)?.label ?? placeholder
                            }
                        </SelectValue>
                    </span>
                </SelectTrigger>
                <SelectContent className="app-surface-raised border-[var(--app-border)] text-[var(--app-foreground)]">
                    {options.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                            {option.label}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </label>
    );
}

function ViewButton({
    active,
    icon,
    label,
    onClick,
}: {
    active?: boolean;
    icon: React.ReactNode;
    label: string;
    onClick: () => void;
}) {
    return (
        <button
            aria-pressed={active}
            className={cn(
                "app-control inline-flex h-10 items-center gap-2 rounded-xl px-3 text-sm font-medium transition-colors hover:bg-[var(--app-surface-muted)]",
                active && "app-accent-soft",
            )}
            onClick={onClick}
            type="button"
        >
            {icon}
            <span className="sr-only sm:not-sr-only">{label}</span>
        </button>
    );
}

function formatCount(value: number) {
    return new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(value);
}

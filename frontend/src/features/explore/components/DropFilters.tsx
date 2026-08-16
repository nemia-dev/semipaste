import { Grid2X2, List, SlidersHorizontal, Tag } from "lucide-react";
import type React from "react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import type { PasteFeedPeriod } from "@/graphql/generated";
import type { Language } from "@/graphql/schema-types";
import { cn } from "@/lib/utils";
import { DropSortSelect } from "@/features/explore/components/DropSortSelect";
import type { ExploreView } from "@/features/explore/hooks/useExploreDrops";

export function DropFilters({
    languages,
    mode,
    onLanguageChange,
    onModeChange,
    onPeriodChange,
    onTagChange,
    onViewChange,
    period,
    selectedLanguage,
    selectedTag,
    tags,
    view,
}: {
    languages: Language[];
    mode: "HOT" | "LATEST" | "TOP";
    onLanguageChange: (value: string) => void;
    onModeChange: (value: "HOT" | "LATEST" | "TOP") => void;
    onPeriodChange: (value: PasteFeedPeriod) => void;
    onTagChange: (value: string) => void;
    onViewChange: (value: ExploreView) => void;
    period: PasteFeedPeriod;
    selectedLanguage: string;
    selectedTag: string;
    tags: { name: string }[];
    view: ExploreView;
}) {
    return (
        <div className="mb-4 rounded-lg border border-white/10 bg-[#070b15] p-4">
            <div className="grid gap-4 lg:grid-cols-[1fr_1fr_0.8fr_0.7fr_auto] lg:items-end">
                <FilterSelect
                    icon={<SlidersHorizontal className="size-4 shrink-0 text-violet-300" />}
                    label="Language"
                    onValueChange={onLanguageChange}
                    placeholder="All languages"
                    value={selectedLanguage}
                >
                    <SelectItem value="__all__">All languages</SelectItem>
                    {languages.map((language) => (
                        <SelectItem key={language.value} value={language.value}>
                            {language.label}
                        </SelectItem>
                    ))}
                </FilterSelect>

                <FilterSelect
                    icon={<Tag className="size-4 shrink-0 text-violet-300" />}
                    label="Tag"
                    onValueChange={onTagChange}
                    placeholder="All tags"
                    value={selectedTag}
                >
                    <SelectItem value="__all__">All tags</SelectItem>
                    {tags.map((item) => (
                        <SelectItem key={item.name} value={item.name}>
                            #{item.name}
                        </SelectItem>
                    ))}
                </FilterSelect>

                <DropSortSelect onValueChange={onModeChange} value={mode} />

                <FilterSelect
                    label="Time range"
                    onValueChange={(value) => onPeriodChange(value as PasteFeedPeriod)}
                    placeholder="All time"
                    value={period}
                >
                    <SelectItem value="ALL">All time</SelectItem>
                    <SelectItem value="TODAY">Today</SelectItem>
                    <SelectItem value="WEEK">This week</SelectItem>
                    <SelectItem value="MONTH">This month</SelectItem>
                    <SelectItem value="YEAR">This year</SelectItem>
                </FilterSelect>

                <div className="flex items-center justify-end gap-2">
                    <ViewButton active={view === "list"} icon={<List className="size-5" />} label="List" onClick={() => onViewChange("list")} />
                    <ViewButton active={view === "grid"} icon={<Grid2X2 className="size-5" />} label="Grid" onClick={() => onViewChange("grid")} />
                </div>
            </div>
        </div>
    );
}

function FilterSelect({
    children,
    icon,
    label,
    onValueChange,
    placeholder,
    value,
}: {
    children: React.ReactNode;
    icon?: React.ReactNode;
    label: string;
    onValueChange: (value: string) => void;
    placeholder: string;
    value: string;
}) {
    return (
        <label className="block">
            <span className="mb-2 block text-xs font-medium text-slate-400">{label}</span>
            <Select
                onValueChange={(nextValue) => onValueChange(nextValue === "__all__" ? "" : nextValue ?? "")}
                value={value || "__all__"}
            >
                <SelectTrigger className="h-10 w-full border-white/10 bg-[#080c16] px-3 text-slate-200">
                    <span className="inline-flex min-w-0 items-center gap-2">
                        {icon}
                        <SelectValue placeholder={placeholder} />
                    </span>
                </SelectTrigger>
                <SelectContent className="border-white/10 bg-[#101624] text-slate-200">{children}</SelectContent>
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
            className={cn(
                "inline-flex h-10 items-center gap-2 rounded-lg px-3 text-sm font-medium text-slate-300 transition-colors hover:bg-white/[0.05] hover:text-white",
                active && "border border-violet-400/35 bg-violet-500/15 text-violet-200",
            )}
            onClick={onClick}
            type="button"
        >
            {icon}
            {label}
        </button>
    );
}

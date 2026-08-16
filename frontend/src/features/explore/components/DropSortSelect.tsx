import { ArrowUpDown } from "lucide-react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import type { PasteFeedMode } from "@/graphql/generated";

const sortOptions = [
    { label: "Newest", value: "LATEST" },
    { label: "Top rated", value: "TOP" },
    { label: "Trending", value: "HOT" },
] as const;

export function DropSortSelect({
    onValueChange,
    value,
}: {
    onValueChange: (value: PasteFeedMode) => void;
    value: PasteFeedMode;
}) {
    return (
        <label className="block">
            <span className="mb-2 block text-xs font-medium text-[var(--app-muted)]">Sort by</span>
            <Select
                items={sortOptions}
                onValueChange={(nextValue) => onValueChange(nextValue as PasteFeedMode)}
                value={value}
            >
                <SelectTrigger className="app-control h-11 w-full px-3">
                    <span className="inline-flex items-center gap-2">
                        <ArrowUpDown className="size-4 text-[var(--app-primary)]" />
                        <SelectValue>
                            {(selectedValue) =>
                                sortOptions.find((option) => option.value === selectedValue)?.label ?? "Select sorting"
                            }
                        </SelectValue>
                    </span>
                </SelectTrigger>
                <SelectContent className="app-surface-raised border-[var(--app-border)] text-[var(--app-foreground)]">
                    {sortOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                            {option.label}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </label>
    );
}

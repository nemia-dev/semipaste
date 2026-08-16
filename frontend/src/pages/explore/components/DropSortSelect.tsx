import { ArrowUpDown } from "lucide-react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import type { PasteFeedMode } from "@/graphql/generated";

export function DropSortSelect({
    onValueChange,
    value,
}: {
    onValueChange: (value: PasteFeedMode) => void;
    value: PasteFeedMode;
}) {
    return (
        <label className="block">
            <span className="mb-2 block text-xs font-medium text-slate-400">Sort by</span>
            <Select onValueChange={(nextValue) => onValueChange(nextValue as PasteFeedMode)} value={value}>
                <SelectTrigger className="h-10 w-full border-white/10 bg-[#080c16] px-3 text-slate-200">
                    <span className="inline-flex items-center gap-2">
                        <ArrowUpDown className="size-4 text-slate-300" />
                        <SelectValue />
                    </span>
                </SelectTrigger>
                <SelectContent className="border-white/10 bg-[#101624] text-slate-200">
                    <SelectItem value="LATEST">Newest</SelectItem>
                    <SelectItem value="TOP">Top rated</SelectItem>
                    <SelectItem value="HOT">Trending</SelectItem>
                </SelectContent>
            </Select>
        </label>
    );
}

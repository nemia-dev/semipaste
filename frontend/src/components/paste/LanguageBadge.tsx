import { Braces } from "lucide-react";
import { cn } from "@/lib/utils";
import type { LanguageMeta } from "@/components/paste/types";

const languageMeta: Record<string, LanguageMeta> = {
    Python: {
        shortLabel: "PY",
        Icon: Braces,
        className: "border-yellow-400/25 bg-yellow-500/10 text-yellow-700 dark:text-yellow-300",
    },
    JavaScript: {
        shortLabel: "JS",
        className: "border-yellow-400/40 bg-yellow-500/10 text-yellow-700 dark:text-yellow-300",
    },
    TypeScript: {
        shortLabel: "TS",
        className: "border-sky-400/35 bg-sky-500/10 text-sky-700 dark:text-sky-300",
    },
    Go: {
        shortLabel: "GO",
        className: "border-cyan-400/35 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300",
    },
    Rust: {
        shortLabel: "RS",
        className: "border-stone-300/35 bg-stone-400/10 text-stone-700 dark:text-stone-300",
    },
    SQL: {
        shortLabel: "SQL",
        className: "border-fuchsia-400/35 bg-fuchsia-500/10 text-fuchsia-700 dark:text-fuchsia-300",
    },
    Bash: {
        shortLabel: "SH",
        className: "border-emerald-400/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
    },
};

export function LanguageBadge({ language }: { language: string }) {
    const meta =
        languageMeta[language] ??
        ({
            shortLabel: language.slice(0, 2).toUpperCase(),
            className: "border-[var(--app-primary-border)] bg-[var(--app-primary-soft)] text-[var(--app-primary)]",
        } satisfies LanguageMeta);
    const Icon = meta.Icon;

    return (
        <span className="app-control inline-flex h-8 w-fit items-center gap-2 rounded-lg px-2.5 text-sm">
            <span
                className={cn(
                    "inline-flex size-5 items-center justify-center rounded-sm border text-[10px] font-semibold leading-none",
                    meta.className,
                )}
            >
                {Icon ? <Icon className="size-3.5" /> : meta.shortLabel}
            </span>
            {language}
        </span>
    );
}

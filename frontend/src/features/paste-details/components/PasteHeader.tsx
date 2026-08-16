import { Link } from "@tanstack/react-router";
import type React from "react";
import { FilePlus2, Globe2, UserRound } from "lucide-react";
import { PasteActions } from "@/features/paste-details/components/PasteActions";
import { PasteTags } from "@/components/paste/PasteTags";
import { LanguageBadge } from "@/components/paste/LanguageBadge";

export function PasteHeader({ pasteId }: { pasteId: string }) {
    return (
        <header className="mb-4 grid gap-4 lg:grid-cols-[1fr_auto]">
            <div className="grid grid-cols-[4.5rem_1fr] gap-5">
                <span className="flex size-16 items-center justify-center rounded-lg border border-violet-400/25 bg-violet-500/15 text-violet-300">
                    <FilePlus2 className="size-10" />
                </span>
                <div className="min-w-0">
                    <div className="mb-2 flex items-center gap-2 text-sm">
                        <Link className="font-medium text-violet-300 hover:text-violet-200" to="/explore">
                            Explore
                        </Link>
                        <span className="text-slate-500">/</span>
                        <span className="truncate text-slate-300">Fibonacci Sequence in Python</span>
                    </div>
                    <h1 className="text-3xl font-semibold leading-tight text-white">
                        Fibonacci Sequence in Python
                    </h1>
                    <p className="mt-2 text-sm text-slate-300 sm:text-base">
                        Simple function to generate Fibonacci numbers up to n terms.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                        <LanguageBadge language="Python" />
                        <MetaBadge icon={<Globe2 className="size-4" />} label="Public" />
                        <MetaBadge icon={<UserRound className="size-4" />} label="Anonymous" />
                        <MetaBadge label="Just now" />
                        <PasteTags tags={["python", "algorithms", "snippet"]} extraCount={1} />
                    </div>
                    <span className="sr-only">Paste id {pasteId}</span>
                </div>
            </div>
            <PasteActions />
        </header>
    );
}

function MetaBadge({ icon, label }: { icon?: React.ReactNode; label: string }) {
    return (
        <span className="inline-flex h-8 items-center gap-2 rounded-md border border-white/10 bg-white/[0.03] px-3 text-sm text-slate-200">
            {icon}
            {label}
        </span>
    );
}

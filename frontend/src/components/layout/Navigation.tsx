import { Link } from "@tanstack/react-router";
import {
    ChevronDown,
    Clock3,
    FileText,
    Globe2,
    Search,
    Sparkles,
    Sun,
} from "lucide-react";
import { SignInDialog } from "@/features/auth/components/SignInDialog";
import { PageContainer } from "@/components/layout/PageContainer";

export const Navigation = () => (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#05070d]/90 backdrop-blur-xl">
        <PageContainer className="flex min-h-18 flex-col gap-4 py-3 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
            <Link to="/" className="flex shrink-0 items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-lg border border-violet-400/40 bg-violet-500/10 text-violet-300 shadow-[0_0_24px_rgba(139,92,246,0.24)]">
                    <Sparkles className="size-6" />
                </span>
                <span className="text-2xl font-semibold tracking-normal text-white">
                    CodeDrop
                </span>
            </Link>

            <label className="relative flex h-11 w-full max-w-2xl items-center lg:flex-1">
                <Search className="pointer-events-none absolute left-4 size-5 text-slate-400" />
                <input
                    className="h-full w-full rounded-lg border border-white/10 bg-[#090d18] px-12 text-sm text-slate-100 outline-none transition placeholder:text-slate-400 focus:border-violet-400/70 focus:ring-3 focus:ring-violet-500/20"
                    placeholder="Search pastes, languages, or users..."
                    type="search"
                />
                <kbd className="pointer-events-none absolute right-3 hidden h-7 items-center gap-1 rounded-md border border-white/10 bg-white/[0.03] px-2 text-xs text-slate-300 sm:flex">
                    Ctrl K
                </kbd>
            </label>

            <nav className="flex flex-wrap items-center gap-1">
                <Link
                    to="/explore"
                    className="inline-flex h-10 items-center gap-2 rounded-lg px-3 text-sm font-medium text-slate-200 transition-colors hover:bg-white/5 hover:text-white"
                    activeProps={{ className: "bg-white/5 text-white" }}
                >
                    <Globe2 className="size-4" />
                    Explore
                </Link>
                <Link
                    to="/recent"
                    className="inline-flex h-10 items-center gap-2 rounded-lg px-3 text-sm font-medium text-slate-200 transition-colors hover:bg-white/5 hover:text-white"
                    activeProps={{ className: "bg-white/5 text-white" }}
                >
                    <Clock3 className="size-4" />
                    Recent
                </Link>
                <Link
                    to="/my-pastes"
                    className="inline-flex h-10 items-center gap-2 rounded-lg px-3 text-sm font-medium text-slate-200 transition-colors hover:bg-white/5 hover:text-white"
                    activeProps={{ className: "bg-white/5 text-white" }}
                >
                    <FileText className="size-4" />
                    My Pastes
                    <ChevronDown className="size-3.5" />
                </Link>
                <button
                    aria-label="Toggle theme"
                    className="inline-flex size-10 items-center justify-center rounded-lg text-slate-200 transition-colors hover:bg-white/5 hover:text-white"
                    type="button"
                >
                    <Sun className="size-5" />
                </button>
                <SignInDialog />
            </nav>
        </PageContainer>
    </header>
);


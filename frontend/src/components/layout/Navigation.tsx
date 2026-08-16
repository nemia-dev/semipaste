import { Link } from "@tanstack/react-router";
import {
    FileText,
    Globe2,
    Moon,
    Plus,
    Search,
    Sparkles,
    Sun,
} from "lucide-react";
import { useTheme } from "@/app/theme";
import { PageContainer } from "@/components/layout/PageContainer";
import { SignInDialog } from "@/features/auth/components/SignInDialog";

const navLinkClass =
    "inline-flex h-10 items-center gap-2 rounded-xl px-3 text-sm font-medium text-[var(--app-muted)] transition-colors hover:bg-[var(--app-surface-muted)] hover:text-[var(--app-foreground)]";
const mobileNavLinkClass =
    "inline-flex h-10 shrink-0 items-center gap-2 rounded-xl border border-[var(--app-border)] px-3 text-sm font-medium text-[var(--app-muted)]";
const primaryNavLinkClass =
    "inline-flex h-10 items-center gap-2 rounded-xl bg-[#321066] px-4 text-sm font-semibold text-white";
const mobilePrimaryNavLinkClass =
    "inline-flex h-10 shrink-0 items-center gap-2 rounded-xl bg-[#321066] px-3 text-sm font-semibold text-white";

const navItems = [
    { icon: Globe2, label: "Explore", to: "/explore" as const, primary: false },
    { icon: FileText, label: "My pastes", to: "/my-pastes" as const, primary: false },
    { icon: Plus, label: "New drop", to: "/" as const, primary: true },
];

export function Navigation() {
    const { theme, toggleTheme } = useTheme();
    const isDark = theme === "dark";

    return (
        <header className="sticky top-0 z-40 border-b border-[var(--app-border)] bg-[color-mix(in_srgb,var(--app-background),transparent_8%)] backdrop-blur-xl">
            <PageContainer className="py-3">
                <div className="relative flex min-h-11 items-center gap-3 lg:gap-6">
                    <Link to="/" className="flex shrink-0 items-center gap-3">
                        <span className="flex size-10 items-center justify-center rounded-xl bg-[var(--app-primary)] text-[var(--app-primary-foreground)]">
                            <Sparkles className="size-5" />
                        </span>
                        <span className="text-xl font-semibold tracking-tight text-[var(--app-foreground)] sm:text-2xl">
                            CodeDrop
                        </span>
                    </Link>

                    <label className="relative hidden h-10 w-full max-w-md items-center lg:absolute lg:left-1/2 lg:top-1/2 lg:flex lg:-translate-x-1/2 lg:-translate-y-1/2">
                        <Search className="pointer-events-none absolute left-3.5 size-4 text-[var(--app-muted)]" />
                        <input
                            className="app-control h-full w-full rounded-xl pl-10 pr-16 text-sm outline-none transition focus:border-[var(--app-primary)] focus:ring-3 focus:ring-[var(--app-primary-soft)]"
                            placeholder="Search drops, languages, or users"
                            type="search"
                        />
                        <kbd className="pointer-events-none absolute right-2.5 hidden rounded-md border border-[var(--app-border)] bg-[var(--app-surface-muted)] px-1.5 py-0.5 text-[11px] text-[var(--app-muted)] xl:block">
                            Ctrl K
                        </kbd>
                    </label>

                    <nav className="ml-auto hidden items-center gap-1 md:flex">
                        {navItems.map(({ icon: Icon, label, primary, to }) => (
                            <Link
                                activeProps={{
                                    className: primary
                                        ? primaryNavLinkClass
                                        : `${navLinkClass} bg-[var(--app-primary-soft)] text-[var(--app-primary)]`,
                                }}
                                className={primary ? primaryNavLinkClass : navLinkClass}
                                key={to}
                                to={to}
                            >
                                <Icon className="size-4" />
                                {label}
                            </Link>
                        ))}
                    </nav>

                    <div className="ml-auto flex items-center gap-2 md:ml-3">
                        <button
                            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                            className="inline-flex size-10 items-center justify-center rounded-xl text-[var(--app-muted)] transition-colors hover:bg-[var(--app-surface-muted)] hover:text-[var(--app-foreground)]"
                            onClick={toggleTheme}
                            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
                            type="button"
                        >
                            {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
                        </button>
                        <SignInDialog />
                    </div>
                </div>

                <div className="mt-3 flex gap-2 overflow-x-auto no-scrollbar md:hidden">
                    <label className="relative flex h-10 min-w-56 flex-1 items-center">
                        <Search className="pointer-events-none absolute left-3.5 size-4 text-[var(--app-muted)]" />
                        <input
                            className="app-control h-full w-full rounded-xl pl-10 text-sm outline-none focus:border-[var(--app-primary)] focus:ring-3 focus:ring-[var(--app-primary-soft)]"
                            placeholder="Search drops"
                            type="search"
                        />
                    </label>
                    {navItems.map(({ icon: Icon, label, primary, to }) => (
                        <Link
                            activeProps={{
                                className: primary
                                    ? mobilePrimaryNavLinkClass
                                    : `${mobileNavLinkClass} bg-[var(--app-primary-soft)] text-[var(--app-primary)]`,
                            }}
                            className={primary ? mobilePrimaryNavLinkClass : mobileNavLinkClass}
                            key={to}
                            to={to}
                        >
                            <Icon className="size-4" />
                            <span className="sr-only sm:not-sr-only">{label}</span>
                        </Link>
                    ))}
                </div>
            </PageContainer>
        </header>
    );
}


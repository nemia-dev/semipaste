import type { ReactNode } from "react";

type PageHeaderProps = {
    actions?: ReactNode;
    description?: string;
    eyebrow?: string;
    title: string;
};

export function PageHeader({ actions, description, eyebrow, title }: PageHeaderProps) {
    return (
        <header className="flex flex-col gap-5 border-b border-[var(--app-border)] pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0">
                {eyebrow ? (
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300/80">
                        {eyebrow}
                    </p>
                ) : null}
                <h1 className="text-3xl font-semibold tracking-tight text-[var(--app-foreground)] sm:text-4xl">{title}</h1>
                {description ? <p className="mt-2 max-w-2xl text-sm text-[var(--app-muted)] sm:text-base">{description}</p> : null}
            </div>
            {actions ? <div className="shrink-0">{actions}</div> : null}
        </header>
    );
}

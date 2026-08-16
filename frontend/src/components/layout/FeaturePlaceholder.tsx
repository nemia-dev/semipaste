import { Construction } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { PageHeader } from "@/components/layout/PageHeader";

type FeaturePlaceholderProps = {
    description: string;
    title: string;
};

export function FeaturePlaceholder({ description, title }: FeaturePlaceholderProps) {
    return (
        <main className="py-6 sm:py-10">
            <PageContainer size="default">
                <PageHeader description={description} eyebrow="Workspace" title={title} />
                <section className="app-surface-muted mt-6 grid min-h-64 place-items-center rounded-2xl border border-dashed border-[var(--app-border)] p-8 text-center">
                    <div className="grid justify-items-center gap-3">
                        <span className="flex size-12 items-center justify-center rounded-xl border border-cyan-300/25 bg-cyan-300/10 text-cyan-200">
                            <Construction className="size-5" />
                        </span>
                        <p className="text-sm text-[var(--app-muted)]">This workspace is ready for the next feature pass.</p>
                    </div>
                </section>
            </PageContainer>
        </main>
    );
}

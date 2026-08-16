import { PageContainer } from "@/components/layout/PageContainer";
import { AuthorPanel } from "@/features/paste-details/components/AuthorPanel";
import { Discussion } from "@/features/paste-details/components/Discussion";
import { DropInfo } from "@/features/paste-details/components/DropInfo";
import { LivePreview } from "@/features/paste-details/components/LivePreview";
import { PasteAttachments } from "@/features/paste-details/components/PasteAttachments";
import { PasteCodeBlock } from "@/features/paste-details/components/PasteCodeBlock";
import { PasteHeader } from "@/features/paste-details/components/PasteHeader";
import { RelatedDrops } from "@/features/paste-details/components/RelatedDrops";

type PasteDetailsPageProps = {
    pasteId: string;
};

export const PasteDetailsPage = ({ pasteId }: PasteDetailsPageProps) => {
    return (
        <main className="py-5">
            <PageContainer className="grid gap-5 xl:grid-cols-[minmax(0,2.25fr)_minmax(360px,1fr)]">
                <section className="min-w-0 rounded-lg border border-cyan-400/20 bg-[#060a13] p-4 shadow-[0_0_60px_rgba(14,165,233,0.07)]">
                    <PasteHeader pasteId={pasteId} />
                    <PasteCodeBlock />
                    <LivePreview />
                    <Discussion />
                </section>

                <aside className="grid content-start gap-4">
                    <DropInfo />
                    <PasteAttachments />
                    <RelatedDrops />
                    <AuthorPanel />
                </aside>
            </PageContainer>
        </main>
    );
};

import { PageContainer } from "@/components/layout/PageContainer";
import { DropComposer } from "@/features/create-drop/components/DropComposer";

export const CreateDropPage = () => {
    return (
        <main className="py-5 sm:py-8">
            <PageContainer className="max-w-5xl">
                <DropComposer />
            </PageContainer>
        </main>
    );
};

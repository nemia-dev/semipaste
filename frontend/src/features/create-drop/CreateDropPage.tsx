import { PageContainer } from "@/components/layout/PageContainer";
import { DropComposer } from "@/features/create-drop/components/DropComposer";

export const CreateDropPage = () => {
    return (
        <main className="py-6 sm:py-10">
            <PageContainer className="max-w-[1440px]">
                <DropComposer />
            </PageContainer>
        </main>
    );
};

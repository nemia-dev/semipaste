import { Outlet, createRootRoute } from "@tanstack/react-router";
import { PageContainer } from "@/components/layout/PageContainer";

export const Route = createRootRoute({
    component: RootLayout,
    notFoundComponent: NotFound,
});

function RootLayout() {
    return <Outlet />;
}

function NotFound() {
    return (
        <main className="py-12">
            <PageContainer size="default">
                <h1 className="text-2xl font-bold">Page not found</h1>
            </PageContainer>
        </main>
    );
}

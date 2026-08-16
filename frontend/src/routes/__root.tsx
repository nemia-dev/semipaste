import { Outlet, createRootRoute } from "@tanstack/react-router";

export const Route = createRootRoute({
    component: RootLayout,
    notFoundComponent: NotFound,
});

function RootLayout() {
    return <Outlet />;
}

function NotFound() {
    return (
        <main className="mx-auto max-w-7xl px-6 py-12">
            <h1 className="text-2xl font-bold">Page not found</h1>
        </main>
    );
}

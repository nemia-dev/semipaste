import { Outlet } from "@tanstack/react-router";
import { Navigation } from "@/components/layout/Navigation";

export const AppLayout = () => {
    return (
        <div className="relative isolate min-h-screen overflow-x-clip bg-[var(--app-background)] text-[var(--app-foreground)]">
            <div
                aria-hidden="true"
                className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_8%_-10%,var(--app-glow-one),transparent_28rem),radial-gradient(circle_at_92%_0%,var(--app-glow-two),transparent_30rem)]"
            />
            <Navigation />
            <div className="relative">
                <Outlet />
            </div>
        </div>
    );
};

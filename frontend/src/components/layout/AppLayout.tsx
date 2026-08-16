import { Outlet } from "@tanstack/react-router";
import { Navigation } from "@/components/layout/Navigation";

export const AppLayout = () => {
    return (
        <div className="dark relative isolate min-h-screen overflow-x-clip bg-[var(--app-background)] text-slate-100">
            <div
                aria-hidden="true"
                className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_8%_-10%,rgba(34,211,238,0.12),transparent_28rem),radial-gradient(circle_at_92%_0%,rgba(167,139,250,0.14),transparent_30rem)]"
            />
            <Navigation />
            <div className="relative">
                <Outlet />
            </div>
        </div>
    );
};

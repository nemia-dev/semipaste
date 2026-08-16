import { Outlet } from "@tanstack/react-router";
import { Navigation } from "@/components/layout/Navigation";

export const AppLayout = () => {
    return (
        <div className="dark min-h-screen bg-[#02040a] text-slate-100">
            <Navigation />
            <Outlet />
        </div>
    );
};

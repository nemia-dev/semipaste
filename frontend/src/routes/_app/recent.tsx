import { createFileRoute } from "@tanstack/react-router";
import { RecentDropsPage } from "@/features/recent/RecentDropsPage";

export const Route = createFileRoute("/_app/recent")({
    component: RecentDropsPage,
});

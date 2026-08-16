import { createFileRoute } from "@tanstack/react-router";
import { RecentDropsPage } from "@/pages/recent/RecentDropsPage";

export const Route = createFileRoute("/_app/recent")({
    component: RecentDropsPage,
});

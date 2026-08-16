import { createFileRoute } from "@tanstack/react-router";
import { ExploreDropsPage } from "@/features/explore/ExploreDropsPage";

export const Route = createFileRoute("/_app/explore")({
    component: ExploreDropsPage,
});

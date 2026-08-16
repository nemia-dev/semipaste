import { createFileRoute } from "@tanstack/react-router";
import { MyPastesPage } from "@/pages/my-pastes/MyPastesPage";

export const Route = createFileRoute("/_app/my-pastes")({
    component: MyPastesPage,
});

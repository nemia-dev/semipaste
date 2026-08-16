import { createFileRoute } from "@tanstack/react-router";
import { MyPastesPage } from "@/features/my-pastes/MyPastesPage";

export const Route = createFileRoute("/_app/my-pastes")({
    component: MyPastesPage,
});

import { createFileRoute } from "@tanstack/react-router";
import { CreateDropPage } from "@/features/create-drop/CreateDropPage";

export const Route = createFileRoute("/_app/")({
    component: CreateDropPage,
});

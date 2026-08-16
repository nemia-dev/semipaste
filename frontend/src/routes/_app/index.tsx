import { createFileRoute } from "@tanstack/react-router";
import { CreateDropPage } from "@/pages/create-drop/CreateDropPage";

export const Route = createFileRoute("/_app/")({
    component: CreateDropPage,
});

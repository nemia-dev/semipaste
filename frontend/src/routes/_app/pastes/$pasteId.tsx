import { createFileRoute } from "@tanstack/react-router";
import { PasteDetailsPage } from "@/features/paste-details/PasteDetailsPage";

export const Route = createFileRoute("/_app/pastes/$pasteId")({
    component: PasteDetailsRoute,
});

function PasteDetailsRoute() {
    const { pasteId } = Route.useParams();

    return <PasteDetailsPage pasteId={pasteId} />;
}

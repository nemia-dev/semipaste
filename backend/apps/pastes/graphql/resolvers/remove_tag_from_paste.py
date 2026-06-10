import logging

from django.db import DatabaseError, transaction
from strawberry import Info

from api.graphql.errors import (
    NotAuthenticatedError,
    OperationFailedError,
    PermissionDeniedError,
)
from apps.pastes.graphql.errors import PasteNotFoundError, TagNotFoundError
from apps.pastes.graphql.inputs import RemoveTagFromPasteInput
from apps.pastes.graphql.results import RemoveTagFromPasteResult, TagRemovedFromPaste
from apps.pastes.models import PasteBin, PasteTag
from apps.pastes.services.tags import normalize_tag_name

logger = logging.getLogger(__name__)


def remove_tag_from_paste(
    info: Info,
    data_input: RemoveTagFromPasteInput,
) -> RemoveTagFromPasteResult:
    user = info.context.request.user

    if not user.is_authenticated:
        return NotAuthenticatedError(
            message="You need to be logged in.",
        )

    try:
        paste = PasteBin.objects.get(pk=data_input.paste_id)

    except PasteBin.DoesNotExist:
        return PasteNotFoundError()

    if not user.is_superuser and paste.author_id != user.id:
        return PermissionDeniedError(
            message="You cannot edit this paste.",
        )

    tag_name = normalize_tag_name(data_input.tag_name)

    try:
        tag = PasteTag.objects.get(name=tag_name)

    except PasteTag.DoesNotExist:
        return TagNotFoundError()

    try:
        with transaction.atomic():
            paste.tags.remove(tag)

    except DatabaseError:
        logger.exception("Database error while removing tag from paste.")
        return OperationFailedError(
            message="Could not remove tag from paste.",
        )

    except Exception:
        logger.exception("Unexpected error while removing tag from paste.")
        return OperationFailedError(
            message="Unexpected error while removing tag from paste.",
        )

    return TagRemovedFromPaste()


import logging

from django.db import DatabaseError, transaction
from strawberry import Info

from api.graphql.errors import NotAuthenticatedError, OperationFailedError
from apps.pastes.graphql.errors import PasteNotFoundError, PastePermissionDeniedError
from apps.pastes.graphql.inputs import DeletePasteInput
from apps.pastes.graphql.results import DeletePasteResult, PasteDeleted
from apps.pastes.models import PasteBin

logger = logging.getLogger(__name__)


def delete_paste(info: Info, data_input: DeletePasteInput) -> DeletePasteResult:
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
        return PastePermissionDeniedError()

    try:
        with transaction.atomic():
            paste.delete()

    except DatabaseError:
        logger.exception("Database error while deleting paste.")
        return OperationFailedError(
            message="Could not delete paste.",
        )

    except Exception:
        logger.exception("Unexpected error while deleting paste.")
        return OperationFailedError(
            message="Unexpected error while deleting paste.",
        )

    return PasteDeleted()


import logging

from django.db import DatabaseError, transaction
from strawberry import Info

from api.graphql.errors import (
    NotAuthenticatedError,
    OperationFailedError,
    PermissionDeniedError,
)
from apps.pastes.graphql.errors import TagNotFoundError
from apps.pastes.graphql.inputs import DeleteTagInput
from apps.pastes.graphql.results import DeleteTagResult, TagDeleted
from apps.pastes.models import PasteTag
from apps.pastes.services.tags import normalize_tag_name

logger = logging.getLogger(__name__)


def delete_tag(info: Info, data_input: DeleteTagInput) -> DeleteTagResult:
    user = info.context.request.user

    if not user.is_authenticated:
        return NotAuthenticatedError(
            message="You need to be logged in.",
        )

    if not user.is_superuser:
        return PermissionDeniedError(
            message="Only superusers can delete tags globally.",
        )

    tag_name = normalize_tag_name(data_input.tag_name)

    try:
        tag = PasteTag.objects.get(name=tag_name)

    except PasteTag.DoesNotExist:
        return TagNotFoundError()

    try:
        with transaction.atomic():
            tag.delete()

    except DatabaseError:
        logger.exception("Database error while deleting tag.")
        return OperationFailedError(
            message="Could not delete tag.",
        )

    except Exception:
        logger.exception("Unexpected error while deleting tag.")
        return OperationFailedError(
            message="Unexpected error while deleting tag.",
        )

    return TagDeleted()


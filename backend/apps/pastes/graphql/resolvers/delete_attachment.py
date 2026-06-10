import logging

from django.db import DatabaseError, transaction
from strawberry import Info

from api.graphql.errors import (
    NotAuthenticatedError,
    OperationFailedError,
    PermissionDeniedError,
)
from apps.pastes.graphql.errors import AttachmentNotFoundError
from apps.pastes.graphql.inputs import DeleteAttachmentInput
from apps.pastes.graphql.results import AttachmentDeleted, DeleteAttachmentResult
from apps.pastes.models import Attachment

logger = logging.getLogger(__name__)


def delete_attachment(info: Info, data_input: DeleteAttachmentInput) -> DeleteAttachmentResult:
    user = info.context.request.user

    if not user.is_authenticated:
        return NotAuthenticatedError(
            message="You need to be logged in.",
        )

    try:
        attachment = Attachment.objects.select_related("paste__author").get(
            pk=data_input.attachment_id,
        )

    except Attachment.DoesNotExist:
        return AttachmentNotFoundError()

    paste_author = attachment.paste.author

    if not user.is_superuser and user != paste_author:
        return PermissionDeniedError(
            message="You cannot delete this attachment.",
        )

    try:
        with transaction.atomic():
            image = attachment.image
            attachment.delete()

            if image:
                image.delete(save=False)

    except DatabaseError:
        logger.exception("Database error while deleting attachment.")
        return OperationFailedError(
            message="Could not delete attachment.",
        )

    except Exception:
        logger.exception("Unexpected error while deleting attachment.")
        return OperationFailedError(
            message="Unexpected error while deleting attachment.",
        )

    return AttachmentDeleted()


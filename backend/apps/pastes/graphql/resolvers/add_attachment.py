import logging

from strawberry import Info

from api.graphql.errors import OperationFailedError
from apps.pastes.graphql.errors import (
    AttachmentUploadExpiredError,
    InvalidAttachmentTokenError,
)
from apps.pastes.graphql.inputs import AddAttachmentInput
from apps.pastes.graphql.results import AttachmentUploadResult, AttachmentUploaded
from apps.pastes.models import Attachment, PasteBin

logger = logging.getLogger(__name__)


def add_attachment(info: Info, input: AddAttachmentInput) -> AttachmentUploadResult:
    token = input.token
    description = input.description
    file = input.image

    logger.debug(f"Received add attachment request with token {token}")
    logger.debug(f"Received files {file}")

    try:
        paste = PasteBin.objects.get(attachment_token=token)

        if not paste.is_uploading_attachments_allowed():
            return AttachmentUploadExpiredError()

        attachment = Attachment.objects.create(paste=paste, image=file, description=description)
        attachment.save()
        logger.debug(f"Attachment saved: {attachment}")

        return AttachmentUploaded(attachment=attachment)

    except PasteBin.DoesNotExist:
        return InvalidAttachmentTokenError()

    except Exception as e:
        logger.exception(f"{e}")
        return OperationFailedError()


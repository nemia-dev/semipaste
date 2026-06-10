import logging

from django.db import DatabaseError, transaction
from strawberry import Info

from api.graphql.errors import OperationFailedError, ValidationError
from apps.pastes.graphql.errors import (
    EmptyPasteTextError,
    EmptyPasteTitleError,
    PasteNotFoundError,
    PastePermissionDeniedError,
)
from apps.pastes.graphql.inputs import EditPasteInput
from apps.pastes.graphql.results import EditPasteResult, PasteUpdated
from apps.pastes.models import PasteBin
from apps.pastes.services.tags import normalize_tag_name, validate_tag_name, sync_paste_tags

logger = logging.getLogger(__name__)


def edit_paste(info: Info, data_input: EditPasteInput) -> EditPasteResult:
    user = info.context.request.user

    try:
        paste = PasteBin.objects.get(pk=data_input.paste_id)
    except PasteBin.DoesNotExist:
        return PasteNotFoundError()

    if not user.is_superuser and paste.author_id != user.id:
        return PastePermissionDeniedError()

    if data_input.title is not None:
        title = data_input.title.strip()

        if not title:
            return EmptyPasteTitleError()

        paste.title = title

    if data_input.text is not None:
        text = data_input.text.strip()

        if not text:
            return EmptyPasteTextError()

        paste.text = text

    if data_input.expire_after is not None:
        paste.expire_after = data_input.expire_after.value
        paste.expires_at = paste.calculate_expires_at()

    if data_input.visible is not None:
        paste.visible = data_input.visible

    if data_input.language is not None:
        paste.language = data_input.language

    if data_input.tags is not None:
        for tag_name in data_input.tags:
            normalized = normalize_tag_name(tag_name)

            if normalized and not validate_tag_name(normalized):
                return ValidationError(
                    field="tags",
                    message=f"Invalid tag name: {tag_name}",
                )

    try:
        with transaction.atomic():
            paste.save()

            if data_input.tags is not None:
                sync_paste_tags(
                    paste=paste,
                    tag_names=data_input.tags,
                )

    except DatabaseError:
        logger.exception("Database error while editing paste.")
        return OperationFailedError(
            message="Could not edit paste.",
        )

    except Exception:
        logger.exception("Unexpected error while editing paste.")
        return OperationFailedError(
            message="Unexpected error while editing paste.",
        )

    return PasteUpdated(paste=paste)


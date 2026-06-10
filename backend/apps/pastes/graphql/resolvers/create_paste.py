# pastes/graphql/resolvers/create_paste.py

import logging

from django.db import DatabaseError, transaction
from strawberry import Info

from api.graphql.errors import OperationFailedError, ValidationError
from apps.pastes.graphql.errors import EmptyPasteTextError, EmptyPasteTitleError
from apps.pastes.graphql.inputs import CreatePasteInput
from apps.pastes.graphql.results import CreatePasteResult, PasteCreated
from apps.pastes.models import PasteBin
from apps.pastes.services.tags import normalize_tag_name, validate_tag_name, sync_paste_tags

logger = logging.getLogger(__name__)


def create_paste(info: Info, data_input: CreatePasteInput) -> CreatePasteResult:
    user = info.context.request.user

    title = data_input.title.strip()
    text = data_input.text.strip()

    if not title:
        return EmptyPasteTitleError()

    if not text:
        return EmptyPasteTextError()

    for tag_name in data_input.tags:
        normalized = normalize_tag_name(tag_name)

        if normalized and not validate_tag_name(normalized):
            return ValidationError(
                field="tags",
                message=f"Invalid tag name: {tag_name}",
            )

    try:
        with transaction.atomic():
            paste = PasteBin.objects.create(
                title=title,
                text=text,
                expire_after=data_input.expire_after.value,
                visible=data_input.visible,
                language=data_input.language,
                author=user if user.is_authenticated else None,
            )

            sync_paste_tags(
                paste=paste,
                tag_names=data_input.tags,
            )

    except DatabaseError:
        logger.exception("Database error while creating paste.")
        return OperationFailedError(
            message="Could not create paste.",
        )

    except Exception:
        logger.exception("Unexpected error while creating paste.")
        return OperationFailedError(
            message="Unexpected error while creating paste.",
        )

    return PasteCreated(
        paste=paste,
        attachment_token=paste.attachment_token,
    )


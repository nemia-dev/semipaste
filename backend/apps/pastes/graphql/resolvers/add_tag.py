from django.db import DatabaseError, IntegrityError, transaction
from strawberry import Info

from api.graphql.errors import OperationFailedError, ValidationError
from apps.pastes.graphql.errors import (
    EmptyTagNameError,
    PasteNotFoundError,
    TagAlreadyAssignedError,
)
from apps.pastes.graphql.inputs import AddTagToPasteInput
from apps.pastes.graphql.results import AddTagToPasteResult, TagAddedToPaste
from apps.pastes.models import PasteBin, PasteTag
from apps.pastes.services.tags import TAG_PATTERN


def add_tag_to_paste(
    info: Info,
    input: AddTagToPasteInput,
) -> AddTagToPasteResult:

    tag_name = input.tag_name.strip().lower()

    if not tag_name:
        return EmptyTagNameError()

    if not TAG_PATTERN.fullmatch(tag_name):
        return ValidationError(
            field="name",
            message="Tag can contain only letters, numbers, underscores and hyphens.",
        )

    try:
        with transaction.atomic():
            paste = PasteBin.objects.get(pk=input.paste_id)

            tag, _ = PasteTag.objects.get_or_create(
                name=tag_name,
            )

            if paste.tags.filter(pk=tag.pk).exists():
                return TagAlreadyAssignedError()

            paste.tags.add(tag)

    except PasteBin.DoesNotExist:
        return PasteNotFoundError()

    except IntegrityError:
        return OperationFailedError(
            message="Could not create tag because of a database conflict.",
        )

    except DatabaseError:
        return OperationFailedError(
            message="Could not add tag to paste.",
        )

    return TagAddedToPaste(tag=tag)


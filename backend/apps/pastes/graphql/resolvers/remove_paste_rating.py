# pastes/graphql/resolvers/remove_paste_rating.py

import logging

from django.db import DatabaseError, transaction
from strawberry import Info

from api.graphql.errors import (
    NotAuthenticatedError,
    OperationFailedError,
)
from apps.pastes.graphql.errors import PasteNotFoundError
from apps.pastes.graphql.inputs import RemovePasteRatingInput
from apps.pastes.graphql.results import PasteRatingRemoved, RemovePasteRatingResult
from apps.pastes.graphql.resolvers.rating_status import build_paste_rating_status
from apps.pastes.models import PasteBin

logger = logging.getLogger(__name__)


def remove_paste_rating(
        info: Info,
        data_input: RemovePasteRatingInput,
) -> RemovePasteRatingResult:
    user = info.context.request.user

    if not user.is_authenticated:
        return NotAuthenticatedError(
            message="You need to be logged in.",
        )

    try:
        with transaction.atomic():
            paste = PasteBin.objects.get(pk=data_input.paste_id)

            paste.ratings.filter(user=user).delete()

    except PasteBin.DoesNotExist:
        return PasteNotFoundError()

    except DatabaseError:
        logger.exception("Database error while removing paste rating.")
        return OperationFailedError(
            message="Could not remove paste rating.",
        )

    status = build_paste_rating_status(
        paste=paste,
        user=user,
    )

    return PasteRatingRemoved(status=status)


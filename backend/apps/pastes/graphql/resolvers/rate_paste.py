import logging
from django.db import DatabaseError, IntegrityError, transaction
from strawberry import Info

from api.graphql.errors import (
    NotAuthenticatedError,
    OperationFailedError,
    ValidationError,
)
from apps.pastes.graphql.errors import PasteNotFoundError
from apps.pastes.graphql.inputs import RatePasteInput
from apps.pastes.graphql.results import PasteRated, RatePasteResult
from apps.pastes.graphql.resolvers.rating_status import build_paste_rating_status
from apps.pastes.models import PasteBin, Rating

logger = logging.getLogger(__name__)


def rate_paste(info: Info, data_input: RatePasteInput) -> RatePasteResult:
    user = info.context.request.user

    if not user.is_authenticated:
        return NotAuthenticatedError(
            message="You need to be logged in.",
        )

    try:
        rating_value = data_input.value.value
    except AttributeError:
        return ValidationError(
            field="value",
            message="Invalid rating value.",
        )

    try:
        with transaction.atomic():
            paste = PasteBin.objects.get(pk=data_input.paste_id)

            Rating.objects.update_or_create(
                paste=paste,
                user=user,
                defaults={
                    "value": rating_value,
                },
            )

    except PasteBin.DoesNotExist:
        return PasteNotFoundError()

    except (DatabaseError, IntegrityError):
        logger.exception("Database error while rating paste.")
        return OperationFailedError(
            message="Could not save paste rating.",
        )

    status = build_paste_rating_status(
        paste=paste,
        user=user,
    )

    return PasteRated(status=status)


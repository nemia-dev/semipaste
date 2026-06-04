import logging

from django.contrib.auth import get_user_model
from django.db import DatabaseError, transaction
from strawberry import Info

from api.graphql.errors import (
    NotAuthenticatedError,
    OperationFailedError,
    ValidationError,
)
from apps.reports.graphql.inputs import ReportUserInput
from apps.reports.graphql.results import ReportUserResult, UserReported
from apps.reports.tasks import send_report_notification_email
from apps.users.graphql.errors import UserNotFoundError

logger = logging.getLogger(__name__)
User = get_user_model()


def report_user(info: Info, data_input: ReportUserInput) -> ReportUserResult:
    logger.debug("Entered report_user resolver.")

    user = info.context.request.user

    if not user.is_authenticated:
        return NotAuthenticatedError(
            message="You need to be logged in.",
        )

    reason = data_input.reason.strip()

    if not reason:
        return ValidationError(
            field="reason",
            message="Reason cannot be empty.",
        )

    try:
        with transaction.atomic():
            reported_user = User.objects.get(pk=data_input.user_id)

            report = reported_user.reports.create(
                author=user,
                reason=reason,
            )

            transaction.on_commit(
                lambda: send_report_notification_email.delay(report.id)
            )

    except User.DoesNotExist:
        return UserNotFoundError()

    except DatabaseError:
        logger.exception("Database error while reporting user.")
        return OperationFailedError(
            message="Could not report user.",
        )

    except Exception:
        logger.exception("Unexpected error while reporting user.")
        return OperationFailedError(
            message="Unexpected error while reporting user.",
        )

    return UserReported()

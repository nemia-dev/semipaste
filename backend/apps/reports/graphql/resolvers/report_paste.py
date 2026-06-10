import logging

from django.db import DatabaseError, transaction
from strawberry import Info

from api.graphql.errors import (
    NotAuthenticatedError,
    OperationFailedError,
    ValidationError,
)
from apps.pastes.models import PasteBin
from apps.pastes.graphql.errors import PasteNotFoundError
from apps.reports.graphql.inputs import ReportPasteInput
from apps.reports.graphql.results import PasteReported, ReportPasteResult
from apps.reports.tasks import send_report_notification_email

logger = logging.getLogger(__name__)


def report_paste(info: Info, data_input: ReportPasteInput) -> ReportPasteResult:
    logger.debug("Entered report_paste resolver.")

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
            reported_paste = PasteBin.objects.get(pk=data_input.paste_id)

            report = reported_paste.reports.create(
                author=user,
                reason=reason,
            )

            transaction.on_commit(
                lambda: send_report_notification_email.delay(report.id)
            )


    except PasteBin.DoesNotExist:
        return PasteNotFoundError()

    except DatabaseError:
        logger.exception("Database error while reporting paste.")
        return OperationFailedError(
            message="Could not report paste.",
        )

    except Exception as e:
        logger.exception("Unexpected error while reporting paste.")
        return OperationFailedError(
            message=f"Unexpected error while reporting paste.",
        )

    return PasteReported()


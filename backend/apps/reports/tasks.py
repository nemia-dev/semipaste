import logging
from celery import shared_task
from django.core.mail import mail_admins
from apps.reports.models import Report

logger = logging.getLogger(__name__)


@shared_task
def send_report_notification_email(report_id: int) -> None:
    report = (
        Report.objects
        .select_related("author", "content_type")
        .filter(pk=report_id)
        .first()
    )

    if report is None:
        logger.warning("Report notification skipped. Report %s does not exist.", report_id)
        return

    subject = f"New report #{report.id}"

    message = (
        f"New report received.\n\n"
        f"Report ID: {report.id}\n"
        f"Reported object type: {report.content_type}\n"
        f"Reported object ID: {report.object_id}\n"
        f"Reported by: {report.author}\n"
        f"Reason: {report.reason}\n"
    )

    mail_admins(
        subject=subject,
        message=message,
        fail_silently=False,
    )


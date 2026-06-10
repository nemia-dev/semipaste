import logging

import strawberry
from django.contrib.contenttypes.models import ContentType
from strawberry import relay, Info

from apps.pastes.models import PasteBin
from apps.reports.graphql.types import PasteReportType, UserReportType
from apps.reports.models import Report
from apps.users.models import User

logger = logging.getLogger(__name__)


@strawberry.type
class ReportQuery:

    @relay.connection(relay.ListConnection[PasteReportType])
    def paste_reports(self, info: Info) -> list[Report]:
        user = info.context.request.user

        if not user.is_superuser:
            logger.warning("Paste reports without privileges requested")
            return []

        pastebin_content_type = ContentType.objects.get_for_model(PasteBin)

        return list(
            Report.objects.filter(
                content_type=pastebin_content_type,
            )
            .select_related("author", "content_type")
            .order_by("-id")
        )

    @relay.connection(relay.ListConnection[UserReportType])
    def user_reports(self, info: Info) -> list[Report]:
        user = info.context.request.user

        if not user.is_superuser:
            logger.warning("User reports without privileges requested")
            return []

        user_content_type = ContentType.objects.get_for_model(User)

        return list(
            Report.objects.filter(
                content_type=user_content_type,
            )
            .select_related("author", "content_type")
            .order_by("-id")
        )


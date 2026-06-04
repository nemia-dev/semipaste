import strawberry
from strawberry import Info, relay

from apps.pastes.graphql.enums import PasteFeedMode, PasteFeedPeriod
from apps.pastes.graphql.types import PasteBinType, PasteTagType
from apps.pastes.models import PasteBin, PasteTag
from apps.pastes.services.languages import get_language_choices
from apps.pastes.services.paste_feed import get_expired_pastes_queryset, get_active_pastes_queryset, with_rating_counts, \
    apply_period_filter


@strawberry.type
class PasteBinQuery:
    @relay.connection(relay.ListConnection[PasteBinType])
    def active_paste_bins(
            self,
            info: Info,
            mode: PasteFeedMode = PasteFeedMode.LATEST,
            period: PasteFeedPeriod = PasteFeedPeriod.ALL,
    ) -> list[PasteBin]:
        queryset = get_active_pastes_queryset().prefetch_related(
            "tags",
            "attachments",
        )

        if mode == PasteFeedMode.TOP:
            queryset = apply_period_filter(queryset, period)
            queryset = with_rating_counts(queryset).order_by("-total_rating", "-created_at")

        elif mode == PasteFeedMode.HOT:
            queryset = with_rating_counts(queryset).order_by("-total_rating", "-created_at")

        else:
            queryset = queryset.order_by("-created_at")

        return list(queryset)

    @relay.connection(relay.ListConnection[PasteBinType])
    def expired_paste_bins(
            self,
            info: Info,
    ) -> list[PasteBin]:
        queryset = get_expired_pastes_queryset().prefetch_related(
            "tags",
            "attachments",
        ).order_by("-expires_at")

        return list(queryset)

    @relay.connection(relay.ListConnection[PasteTagType])
    def paste_tags(
            self,
            info: Info,
    ) -> list[PasteTag]:
        return list(
            PasteTag.objects.all().order_by("name")
        )

    @relay.connection(relay.ListConnection[PasteBinType])
    def admin_paste_bins(self, info: Info) -> list[PasteBin]:
        user = info.context.request.user

        if not user.is_superuser:
            return []

        return list(
            PasteBin.objects.all()
            .prefetch_related("tags", "attachments")
            .order_by("-created_at")
        )


@strawberry.type
class Language:
    value: str
    label: str


@strawberry.type
class LanguageQuery:
    @strawberry.field
    def languages(self) -> list[Language]:
        return [
            Language(value=value, label=label)
            for value, label in get_language_choices()
        ]


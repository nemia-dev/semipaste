from datetime import timedelta

from django.db.models import Count, F, Q, QuerySet
from django.utils import timezone

from apps.pastes.graphql.enums import PasteFeedPeriod
from apps.pastes.models import PasteBin, Rating


def get_active_pastes_queryset() -> QuerySet[PasteBin]:
    now = timezone.now()

    return PasteBin.objects.filter(
        visible=True,
    ).filter(
        Q(expires_at__isnull=True)
        | Q(expires_at__gte=now)
    )


def get_expired_pastes_queryset() -> QuerySet[PasteBin]:
    return PasteBin.objects.filter(
        expires_at__lt=timezone.now(),
    )


def apply_period_filter(
        queryset: QuerySet[PasteBin],
        period: PasteFeedPeriod,
) -> QuerySet[PasteBin]:
    now = timezone.now()

    match period:
        case PasteFeedPeriod.TODAY:
            return queryset.filter(created_at__date=now.date())

        case PasteFeedPeriod.WEEK:
            return queryset.filter(created_at__gte=now - timedelta(days=7))

        case PasteFeedPeriod.MONTH:
            return queryset.filter(created_at__gte=now - timedelta(days=30))

        case PasteFeedPeriod.YEAR:
            return queryset.filter(created_at__gte=now - timedelta(days=365))

        case PasteFeedPeriod.ALL:
            return queryset


def with_rating_counts(queryset: QuerySet[PasteBin]) -> QuerySet[PasteBin]:
    return queryset.annotate(
        likes_count=Count(
            "ratings",
            filter=Q(ratings__value=Rating.RatingValue.LIKE),
        ),
        dislikes_count=Count(
            "ratings",
            filter=Q(ratings__value=Rating.RatingValue.DISLIKE),
        ),
    ).annotate(
        total_rating=F("likes_count") - F("dislikes_count"),
    )


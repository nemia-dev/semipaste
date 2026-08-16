import strawberry
from django.db.models import Count, Q
from strawberry import Info

from apps.pastes.graphql.enums import PasteFeedMode, PasteFeedPeriod
from apps.pastes.graphql.types import PasteBinType, PasteTagType
from apps.pastes.models import PasteBin, PasteTag, Rating
from apps.pastes.services.languages import get_language_choices
from apps.pastes.services.paste_feed import (
    get_expired_pastes_queryset,
    get_active_pastes_queryset,
    with_rating_counts,
    apply_period_filter,
)


@strawberry.type
class ExploreTag:
    name: str
    paste_count: int


@strawberry.type
class ExploreLanguage:
    language: str
    paste_count: int


@strawberry.type
class ExploreStats:
    total_pastes: int
    total_likes: int
    contributors: int


@strawberry.type
class ExplorePastes:
    pastes: list[PasteBinType]
    page: int
    page_size: int
    total_count: int
    total_pages: int
    trending_tags: list[ExploreTag]
    popular_languages: list[ExploreLanguage]
    stats: ExploreStats
    featured_paste: PasteBinType | None


@strawberry.type
class PasteBinQuery:
    @strawberry.field
    def explore_pastes(
        self,
        info: Info,
        language: str | None = None,
        tag: str | None = None,
        search: str | None = None,
        mode: PasteFeedMode = PasteFeedMode.LATEST,
        period: PasteFeedPeriod = PasteFeedPeriod.ALL,
        page: int = 1,
        page_size: int = 12,
    ) -> ExplorePastes:
        page = max(page, 1)
        page_size = min(max(page_size, 1), 50)

        active_pastes = get_active_pastes_queryset()
        filtered_pastes = active_pastes

        if language:
            filtered_pastes = filtered_pastes.filter(language=language)

        if tag:
            filtered_pastes = filtered_pastes.filter(tags__name=tag.strip().lower())

        if search and (search := search.strip()):
            filtered_pastes = filtered_pastes.filter(
                Q(title__icontains=search) | Q(author__username__icontains=search)
            ).distinct()

        if mode == PasteFeedMode.TOP:
            filtered_pastes = apply_period_filter(filtered_pastes, period)
            ordered_pastes = with_rating_counts(filtered_pastes).order_by(
                '-total_rating', '-created_at'
            )
        elif mode == PasteFeedMode.HOT:
            ordered_pastes = with_rating_counts(filtered_pastes).order_by(
                '-total_rating', '-created_at'
            )
        else:
            ordered_pastes = filtered_pastes.order_by('-created_at')

        total_count = ordered_pastes.count()
        total_pages = max((total_count + page_size - 1) // page_size, 1)
        page = min(page, total_pages)
        page_start = (page - 1) * page_size
        pastes = list(
            ordered_pastes.select_related('author').prefetch_related('tags', 'attachments')[
                page_start : page_start + page_size
            ]
        )

        tag_counts = (
            PasteTag.objects.filter(pastes__in=active_pastes)
            .annotate(paste_count=Count('pastes'))
            .order_by('-paste_count', 'name')[:12]
        )
        language_counts = (
            active_pastes.values('language')
            .annotate(paste_count=Count('id'))
            .order_by('-paste_count', 'language')[:7]
        )
        stats = active_pastes.aggregate(
            total_pastes=Count('id'),
            total_likes=Count('ratings', filter=Q(ratings__value=Rating.RatingValue.LIKE)),
            contributors=Count('author', distinct=True),
        )
        featured_paste = (
            with_rating_counts(active_pastes)
            .select_related('author')
            .prefetch_related('tags', 'attachments')
            .order_by('-total_rating', '-created_at')
            .first()
        )

        return ExplorePastes(
            pastes=pastes,
            page=page,
            page_size=page_size,
            total_count=total_count,
            total_pages=total_pages,
            trending_tags=[
                ExploreTag(name=item.name, paste_count=item.paste_count) for item in tag_counts
            ],
            popular_languages=[
                ExploreLanguage(language=item['language'], paste_count=item['paste_count'])
                for item in language_counts
            ],
            stats=ExploreStats(
                total_pastes=stats['total_pastes'] or 0,
                total_likes=stats['total_likes'] or 0,
                contributors=stats['contributors'] or 0,
            ),
            featured_paste=featured_paste,
        )

    @strawberry.field
    def active_paste_bins(
        self,
        info: Info,
        mode: PasteFeedMode = PasteFeedMode.LATEST,
        period: PasteFeedPeriod = PasteFeedPeriod.ALL,
    ) -> list[PasteBinType]:
        queryset = get_active_pastes_queryset().prefetch_related(
            'tags',
            'attachments',
        )

        if mode == PasteFeedMode.TOP:
            queryset = apply_period_filter(queryset, period)
            queryset = with_rating_counts(queryset).order_by('-total_rating', '-created_at')

        elif mode == PasteFeedMode.HOT:
            queryset = with_rating_counts(queryset).order_by('-total_rating', '-created_at')

        else:
            queryset = queryset.order_by('-created_at')

        return list(queryset)

    @strawberry.field
    def expired_paste_bins(
        self,
        info: Info,
    ) -> list[PasteBinType]:
        queryset = (
            get_expired_pastes_queryset()
            .prefetch_related(
                'tags',
                'attachments',
            )
            .order_by('-expires_at')
        )

        return list(queryset)

    @strawberry.field
    def paste_tags(
        self,
        info: Info,
    ) -> list[PasteTagType]:
        return list(PasteTag.objects.all().order_by('name'))

    @strawberry.field
    def admin_paste_bins(self, info: Info) -> list[PasteBinType]:
        user = info.context.request.user

        if not user.is_superuser:
            return []

        return list(
            PasteBin.objects.all().prefetch_related('tags', 'attachments').order_by('-created_at')
        )


@strawberry.type
class Language:
    value: str
    label: str


@strawberry.type
class LanguageQuery:
    @strawberry.field
    def languages(self) -> list[Language]:
        return [Language(value=value, label=label) for value, label in get_language_choices()]

import strawberry
import strawberry_django
from django.db.models import Count, Q
from django.utils import timezone
from strawberry import auto, relay, Info

from apps.pastes.models import Attachment, PasteBin, PasteTag, Rating


@strawberry.type
class PasteRatingStatus:
    is_rated: bool
    value: int | None
    likes: int
    dislikes: int
    total_rating: int


@strawberry_django.type(PasteTag)
class PasteTagType(relay.Node):
    id: relay.NodeID[int]

    name: auto

    @relay.connection(relay.ListConnection["PasteBinType"])
    def active_paste_bins(self, info: Info) -> list[PasteBin]:
        return list(
            self.pastes.filter(
                visible=True,
            )
            .filter(
                Q(expires_at__isnull=True)
                | Q(expires_at__gte=timezone.now())
            )
            .order_by("-created_at")
        )


@strawberry_django.type(Attachment)
class AttachmentType(relay.Node):
    id: relay.NodeID[int]
    image: auto
    description: auto

    @strawberry.field
    def url(self, info: Info) -> str:
        request = info.context.request
        return request.build_absolute_uri(self.image.url)


@strawberry_django.type(PasteBin)
class PasteBinType(relay.Node):
    id: relay.NodeID[int]

    title: auto
    text: auto
    visible: auto
    language: auto
    created_at: auto
    expires_at: auto
    tags: list[PasteTagType]
    attachments: list[AttachmentType]

    @strawberry.field
    def rating_status(self, info: Info) -> PasteRatingStatus:
        rating_counts = self.ratings.aggregate(
            likes=Count(
                "id",
                filter=Q(value=Rating.RatingValue.LIKE),
            ),
            dislikes=Count(
                "id",
                filter=Q(value=Rating.RatingValue.DISLIKE),
            ),
        )

        likes = rating_counts["likes"] or 0
        dislikes = rating_counts["dislikes"] or 0

        user = info.context.request.user
        user_rating = None

        if user.is_authenticated:
            user_rating = (
                self.ratings
                .filter(user=user)
                .values_list("value", flat=True)
                .first()
            )

        return PasteRatingStatus(
            is_rated=user_rating is not None,
            value=user_rating,
            likes=likes,
            dislikes=dislikes,
            total_rating=likes - dislikes,
        )


from django.db.models import Count, Q

from apps.pastes.models import PasteBin, Rating
from apps.pastes.graphql.types import PasteRatingStatus


def build_paste_rating_status(
        *,
        paste: PasteBin,
        user,
) -> PasteRatingStatus:

    rating_counts = paste.ratings.aggregate(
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

    user_rating = None

    if user.is_authenticated:
        user_rating = (
            paste.ratings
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


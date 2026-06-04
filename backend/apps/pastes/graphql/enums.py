from enum import Enum
import strawberry


@strawberry.enum
class RatingValue(Enum):
    LIKE = 1
    DISLIKE = -1


@strawberry.enum
class PasteFeedMode(Enum):
    LATEST = "LATEST"
    TOP = "TOP"
    HOT = "HOT"


@strawberry.enum
class PasteFeedPeriod(Enum):
    TODAY = "TODAY"
    WEEK = "WEEK"
    MONTH = "MONTH"
    YEAR = "YEAR"
    ALL = "ALL"


@strawberry.enum
class PasteExpireOption(Enum):
    NEVER = "NEVER"
    MIN = "MIN"
    HOUR = "HOUR"
    DAY = "DAY"
    WEEK = "WEEK"
    MONTH = "MONTH"
    YEAR = "YEAR"

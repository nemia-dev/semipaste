from datetime import timedelta

EXPIRY_DELTAS: dict[str, timedelta | None] = {
    "NEVER": None,
    "MIN": timedelta(minutes=1),
    "HOUR": timedelta(hours=1),
    "DAY": timedelta(days=1),
    "WEEK": timedelta(weeks=1),
    "MONTH": timedelta(days=30),
    "YEAR": timedelta(days=365),
}
from datetime import timedelta
from django.db import models
from django.utils.translation import gettext_lazy as _


class PasteExpireChoices(models.TextChoices):
    NEVER = "NEVER", _("never")
    MIN = "MIN", _("1 minute")
    HOUR = "HOUR", _("1 hour")
    DAY = "DAY", _("1 day")
    WEEK = "WEEK", _("1 week")
    MONTH = "MONTH", _("1 month")
    YEAR = "YEAR", _("1 year")


PASTE_EXPIRY_DELTAS: dict[str, timedelta | None] = {
    PasteExpireChoices.NEVER: None,
    PasteExpireChoices.MIN: timedelta(minutes=1),
    PasteExpireChoices.HOUR: timedelta(hours=1),
    PasteExpireChoices.DAY: timedelta(days=1),
    PasteExpireChoices.WEEK: timedelta(weeks=1),
    PasteExpireChoices.MONTH: timedelta(days=30),
    PasteExpireChoices.YEAR: timedelta(days=365),
}


def get_paste_expiry_delta(choice: str) -> timedelta | None:
    return PASTE_EXPIRY_DELTAS.get(choice)

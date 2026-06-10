"""Model of a paste and attachment

    Examples:
        See developer guide for detailed usage.

"""

# Standard Library
import logging
import secrets
from datetime import timedelta
from django.conf import settings
from django.contrib.contenttypes.fields import GenericRelation
from django.db import models
from django.utils.translation import gettext_lazy as _
from django.utils import timezone

from apps.pastes.enum import EXPIRY_DELTAS
from apps.pastes.services.expiry import get_paste_expiry_delta, PasteExpireChoices
from apps.pastes.services.languages import PLAIN_TEXT, get_language_choices
from apps.reports.models import Report
from apps.users.models import User

logger = logging.getLogger(__name__)


class PasteBin(models.Model):

    title = models.CharField(_("title"), max_length=50)
    text = models.TextField(_("paste text"))
    created_at = models.DateTimeField(_("created at"), auto_now_add=True)
    visible = models.BooleanField(_("visible"), default=True)

    expire_after = models.CharField(
        _("expire after"),
        max_length=5,
        choices=PasteExpireChoices.choices,
        default=PasteExpireChoices.NEVER,
    )
    expires_at = models.DateTimeField(_("expires at"), null=True, blank=True)

    author = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        verbose_name=_("author"),
        on_delete=models.CASCADE,
        null=True,
        blank=True,
        related_name="pastes",
    )

    language = models.CharField(
        _("language"),
        max_length=50,
        choices=get_language_choices(),
        default=PLAIN_TEXT,
    )

    attachment_token = models.CharField(
        _("token issued to upload attachments"),
        max_length=32,
        db_index=True,
        blank=True,
    )

    reports = GenericRelation(Report, related_query_name="pastes")
    tags = models.ManyToManyField(
        "PasteTag",
        related_name="pastes",
        blank=True,
    )

    objects = models.Manager()

    # Meta
    class Meta:
        ordering = ['id']
        verbose_name = _('Pastebin')
        verbose_name_plural = _('Pastebins')

    def calculate_expires_at(self) -> timezone.datetime | None:
        delta = get_paste_expiry_delta(self.expire_after)

        if delta is None:
            return None

        base_time = self.created_at or timezone.now()
        return base_time + delta

    def save(self, *args, **kwargs):
        is_new = self.pk is None

        if self.author is None and self.expire_after == PasteExpireChoices.NEVER:
            self.expire_after = PasteExpireChoices.WEEK

        if is_new and not self.attachment_token:
            self.attachment_token = secrets.token_hex(16)

        if is_new or self.expires_at is None:
            self.expires_at = self.calculate_expires_at()

        super().save(*args, **kwargs)

    def is_expired(self) -> bool:
        return self.expires_at is not None and timezone.now() >= self.expires_at

    def is_uploading_attachments_allowed(self) -> bool:
        upload_time_limit = self.created_at + timedelta(
            seconds=getattr(settings, "ATTACHMENT_TIMESPAN", 300)
        )
        return timezone.now() < upload_time_limit

    # Special Methods
    def __str__(self) -> str:
        return f'{self.pk}. {self.title}'


def attachment_upload_to(instance: "Attachment", filename: str) -> str:
    return f"attachments/{secrets.token_hex(16)}/{filename}"


class Attachment(models.Model):
    """Attachment model."""

    image = models.ImageField(upload_to=attachment_upload_to)
    description = models.TextField(_("description"), null=True, blank=True)
    paste = models.ForeignKey(
        PasteBin,
        on_delete=models.CASCADE,
        related_name="attachments",
    )

    def __str__(self) -> str:
        return f'{self.paste} - attachment id: {self.pk}, path: {self.image.name}'

    class Meta:
        verbose_name = _('Attachment')
        verbose_name_plural = _('Attachments')


class PasteTag(models.Model):
    name = models.CharField(_("tag name"), max_length=50, unique=True)

    def __str__(self) -> str:
        return self.name


class Rating(models.Model):
    class RatingValue(models.IntegerChoices):
        DISLIKE = -1, _("dislike")
        LIKE = 1, _("like")

    paste = models.ForeignKey(
        PasteBin,
        verbose_name=_("rated paste"),
        on_delete=models.CASCADE,
        related_name="ratings",
    )
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        verbose_name=_("rater"),
        on_delete=models.CASCADE,
        related_name="ratings",
    )
    value = models.SmallIntegerField(choices=RatingValue.choices)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["paste", "user"],
                name="unique_rating_per_user_per_paste",
            )
        ]

    def __str__(self) -> str:
        return f"{self.user.username} rated {self.paste.title}: {self.value}"


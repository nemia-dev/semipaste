import uuid

# Django
from django.contrib.auth.models import AbstractUser, UserManager
from django.contrib.contenttypes.fields import GenericRelation
from django.db import models
from django.utils import timezone
from django.utils.translation import gettext_lazy as _
from django.conf import settings

# Project
from apps.reports.models import Report


class User(AbstractUser):
    """User model."""

    description = models.TextField(_("user's description"))
    is_verified = models.BooleanField(_("is verified"), default=False)
    reports = GenericRelation(Report, related_query_name='users')

    objects = UserManager()

    def __str__(self) -> str:
        return f"{self.username}"


class UserVerificationType(models.TextChoices):
    ACCOUNT_ACTIVATION = "ACCOUNT_ACTIVATION", _("Account activation")
    PASSWORD_RESET = "PASSWORD_RESET", _("Password reset")


class UserVerification(models.Model):
    id = models.UUIDField(
        primary_key=True,
        default=uuid.uuid4,
        editable=False,
    )
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="verification_tokens",
    )
    token_hash = models.CharField(max_length=64)
    token_type = models.CharField(
        max_length=32,
        choices=UserVerificationType.choices,
    )
    created_at = models.DateTimeField(auto_now_add=True)
    expires_at = models.DateTimeField()
    used_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        indexes = [
            models.Index(fields=["token_hash", "token_type"]),
            models.Index(fields=["user", "token_type"]),
        ]

    @property
    def is_used(self) -> bool:
        return self.used_at is not None

    @property
    def is_expired(self) -> bool:
        return timezone.now() >= self.expires_at

    def mark_as_used(self) -> None:
        self.used_at = timezone.now()
        self.save(update_fields=["used_at"])


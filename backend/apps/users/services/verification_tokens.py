import hashlib
import secrets
from datetime import timedelta

from django.utils import timezone

from apps.users.models import UserVerification


def hash_token(token: str) -> str:
    return hashlib.sha256(token.encode()).hexdigest()


def create_verification_token(
        *,
        user,
        token_type: str,
        expires_in: timedelta,
) -> str:
    UserVerification.objects.filter(
        user=user,
        token_type=token_type,
        used_at__isnull=True,
    ).delete()

    raw_token = secrets.token_urlsafe(32)

    UserVerification.objects.create(
        user=user,
        token_hash=hash_token(raw_token),
        token_type=token_type,
        expires_at=timezone.now() + expires_in,
    )

    return raw_token


def get_valid_verification_token(
        *,
        token: str,
        token_type: str,
):
    token_hash = hash_token(token)

    verification = UserVerification.objects.filter(
        token_hash=token_hash,
        token_type=token_type,
        used_at__isnull=True,
        expires_at__gt=timezone.now(),
    ).select_related("user").first()

    return verification


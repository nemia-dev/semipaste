from datetime import timedelta
from celery import shared_task
from django.utils import timezone
from apps.users.models import UserVerification


@shared_task
def clear_old_tokens() -> int:
    threshold = timezone.now() - timedelta(days=7)

    deleted_count, _ = UserVerification.objects.filter(
        used_at__isnull=False,
        used_at__lt=threshold,
    ).delete()

    expired_count, _ = UserVerification.objects.filter(
        expires_at__lt=timezone.now(),
    ).delete()

    return deleted_count + expired_count


import os

from django.db import models
from django.dispatch import receiver

from apps.pastes.models import Attachment, logger


@receiver(models.signals.pre_delete, sender=Attachment)
def auto_delete_attachments_on_delete(  # type: ignore
    sender, instance: Attachment, **kwargs  # type: ignore
):  # type: ignore
    logger.debug("Received post_delete signal for an attachment")
    path = instance.image.path
    if os.path.isfile(path):
        os.remove(path)
        logger.debug(f"Removed {path} from deleting {instance.pk}")
    else:
        logger.warning("Received a post_delete signal for possibly deleted image")


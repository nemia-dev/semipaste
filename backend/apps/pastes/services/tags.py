# pastes/services/tags.py

import re

from apps.pastes.models import PasteTag

TAG_PATTERN = re.compile(r"^[a-zA-Z0-9_-]{1,50}$")


def normalize_tag_name(name: str) -> str:
    return name.strip().lower()


def validate_tag_name(name: str) -> bool:
    return bool(TAG_PATTERN.fullmatch(name))


def sync_paste_tags(paste, tag_names: list[str]) -> None:
    tags: list[PasteTag] = []

    for raw_name in tag_names:
        name = normalize_tag_name(raw_name)

        if not name:
            continue

        if not validate_tag_name(name):
            continue

        tag, _ = PasteTag.objects.get_or_create(name=name)
        tags.append(tag)

    paste.tags.set(tags)


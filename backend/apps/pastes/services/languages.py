# pastes/domain/languages.py

from functools import lru_cache

from pygments.lexers import get_all_lexers

PLAIN_TEXT = "text"


@lru_cache
def get_language_choices() -> list[tuple[str, str]]:
    choices_by_value: dict[str, str] = {PLAIN_TEXT: 'Plain Text'}

    for name, aliases, *_ in get_all_lexers():
        if not aliases:
            continue

        alias = aliases[0]
        choices_by_value.setdefault(alias, name)

    return sorted(
        choices_by_value.items(),
        key=lambda item: item[1].lower(),
    )

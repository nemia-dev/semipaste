from enum import unique, StrEnum


@unique
class DatabaseSource(StrEnum):
    CONTAINER = 'container'
    REMOTE = 'remote'

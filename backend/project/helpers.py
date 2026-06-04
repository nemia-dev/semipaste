import os

import dj_email_url

from project.enums import DatabaseSource
from project.env import env


def parse_env_bool(name, default=False):
    return env.str(name, str(default)).lower() in {'1', 'true', 'yes', 'on'}


def resolve_database_source():
    raw_value = os.environ.get('DB_SOURCE', DatabaseSource.CONTAINER.value).lower()

    try:
        return DatabaseSource(raw_value)
    except ValueError as exc:
        raise ValueError(f'Unsupported DB_SOURCE: {raw_value}') from exc


def resolve_database_settings():
    source = resolve_database_source()
    prefix = 'CONTAINER_DATABASE' if source is DatabaseSource.CONTAINER else 'DATABASE'

    settings = {
        'ENGINE': 'django.db.backends.postgresql',
        'HOST': os.environ.get(f'{prefix}_HOST', 'database'),
        'NAME': os.environ.get(f'{prefix}_NAME', 'postgres'),
        'USER': os.environ.get(f'{prefix}_USER', 'postgres'),
        'PASSWORD': os.environ.get(f'{prefix}_PASS', 'password'),
        'PORT': env.int(f'{prefix}_PORT', 5432),
    }

    return source, settings


def resolve_email_settings():
    if os.environ.get('EMAIL_URL'):
        return dj_email_url.config()

    return {
        'EMAIL_BACKEND': os.environ.get(
            'EMAIL_BACKEND',
            'django.core.mail.backends.smtp.EmailBackend',
        ),
        'EMAIL_FILE_PATH': os.environ.get('EMAIL_FILE_PATH', ''),
        'EMAIL_HOST_USER': os.environ.get('EMAIL_HOST_USER', ''),
        'EMAIL_HOST_PASSWORD': os.environ.get('EMAIL_HOST_PASSWORD', ''),
        'EMAIL_HOST': os.environ.get('EMAIL_HOST', 'localhost'),
        'EMAIL_PORT': env.int('EMAIL_PORT', 25),
        'EMAIL_USE_TLS': parse_env_bool('EMAIL_USE_TLS', False),
        'EMAIL_USE_SSL': parse_env_bool('EMAIL_USE_SSL', False),
        'EMAIL_TIMEOUT': env.int('EMAIL_TIMEOUT', 10),
    }

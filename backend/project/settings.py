# Standard Library
from pathlib import Path

from celery.schedules import crontab
# 3rd-Party
from configurations import Configuration, values
from gqlauth.settings_type import GqlAuthSettings, username_field

from project.env import BASE_DIR, env
from project.helpers import parse_env_bool, resolve_database_settings, resolve_email_settings

DATABASE_SOURCE, DATABASE_SETTINGS = resolve_database_settings()
EMAIL_SETTINGS = resolve_email_settings()


class Common(Configuration):
    APP_NAME = env('APP_NAME', default=env('APP', default='project'))
    ENV_VERSION = env('ENV_VERSION', default='dev')

    SECRET_KEY = values.SecretValue(environ_name='SECRET_KEY', environ_prefix=None)

    DEBUG = parse_env_bool('DEBUG', False)

    ALLOWED_HOSTS = env.list('ALLOWED_HOSTS', default=['backend', 'localhost'])
    CSRF_TRUSTED_ORIGINS = env.list('CSRF_TRUSTED_ORIGINS', default=[])

    INSTALLED_APPS = [
        'django.contrib.admin',
        'django.contrib.auth',
        'django.contrib.contenttypes',
        'django.contrib.sessions',
        'django.contrib.messages',
        'django.contrib.staticfiles',

        'django_filters',
        'gqlauth',
        'strawberry_django',

        'apps.users.apps.UsersConfig',
        'apps.pastes.apps.PastesConfig',
        'apps.reports.apps.ReportsConfig',
        'apps.core.apps.CoreConfig',
    ]

    MIDDLEWARE = [
        'django.middleware.security.SecurityMiddleware',
        "whitenoise.middleware.WhiteNoiseMiddleware",
        'django.contrib.sessions.middleware.SessionMiddleware',
        'django.middleware.common.CommonMiddleware',
        'django.middleware.csrf.CsrfViewMiddleware',
        'django.contrib.auth.middleware.AuthenticationMiddleware',
        'api.middleware.JWTAuthenticationMiddleware',
        'django.contrib.messages.middleware.MessageMiddleware',
        'django.middleware.clickjacking.XFrameOptionsMiddleware',
    ]

    ADMINS = [
        ("Semipaste Admin", env.str("ADMIN_EMAIL", "admin@localhost")),
    ]

    AUTH_USER_MODEL = "users.User"

    GQL_AUTH = GqlAuthSettings(
        LOGIN_FIELDS={username_field},
        LOGIN_REQUIRE_CAPTCHA=False,
    )

    ROOT_URLCONF = 'project.urls'

    TEMPLATES = [
        {
            'BACKEND': 'django.template.backends.django.DjangoTemplates',
            'DIRS': [],
            'APP_DIRS': True,
            'OPTIONS': {
                'context_processors': [
                    'django.template.context_processors.debug',
                    'django.template.context_processors.request',
                    'django.contrib.auth.context_processors.auth',
                    'django.contrib.messages.context_processors.messages',
                ],
            },
        },
    ]

    WSGI_APPLICATION = 'project.wsgi.application'

    DB_SOURCE = DATABASE_SOURCE.value
    DB_HOST = DATABASE_SETTINGS['HOST']
    DB_NAME = DATABASE_SETTINGS['NAME']
    DB_USER = DATABASE_SETTINGS['USER']
    DB_PASS = DATABASE_SETTINGS['PASSWORD']
    DB_PORT = DATABASE_SETTINGS['PORT']
    DATABASES = {
        'default': DATABASE_SETTINGS,
    }

    AUTH_USER_MODEL = 'users.User'

    AUTH_PASSWORD_VALIDATORS = [
        {
            'NAME': 'django.contrib.auth.password_validation.UserAttributeSimilarityValidator',
        },
        {
            'NAME': 'django.contrib.auth.password_validation.MinimumLengthValidator',
        },
        {
            'NAME': 'django.contrib.auth.password_validation.CommonPasswordValidator',
        },
        {
            'NAME': 'django.contrib.auth.password_validation.NumericPasswordValidator',
        },
    ]

    AUTHENTICATION_BACKENDS = [
        "django.contrib.auth.backends.ModelBackend",
    ]

    LANGUAGE_CODE = 'pl-pl'
    TIME_ZONE = 'Europe/Warsaw'
    USE_I18N = True
    USE_TZ = True

    STATIC_URL = '/static/'
    STATIC_ROOT = Path(env.str('DJANGO_STATIC_ROOT', BASE_DIR / 'staticfiles'))
    STORAGES = {
        "default": {
            "BACKEND": "django.core.files.storage.FileSystemStorage",
        },
        "staticfiles": {
            "BACKEND": "whitenoise.storage.CompressedManifestStaticFilesStorage",
        },
    }

    MEDIA_URL = '/media/'
    MEDIA_ROOT = Path(env.str('DJANGO_MEDIA_ROOT', BASE_DIR / 'media'))

    DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'

    EMAIL_BACKEND = EMAIL_SETTINGS['EMAIL_BACKEND']
    EMAIL_FILE_PATH = EMAIL_SETTINGS.get('EMAIL_FILE_PATH', '')
    EMAIL_HOST_USER = EMAIL_SETTINGS['EMAIL_HOST_USER']
    EMAIL_HOST_PASSWORD = EMAIL_SETTINGS['EMAIL_HOST_PASSWORD']
    EMAIL_HOST = EMAIL_SETTINGS['EMAIL_HOST']
    EMAIL_PORT = EMAIL_SETTINGS['EMAIL_PORT']
    EMAIL_USE_TLS = EMAIL_SETTINGS['EMAIL_USE_TLS']
    EMAIL_USE_SSL = EMAIL_SETTINGS['EMAIL_USE_SSL']
    EMAIL_TIMEOUT = EMAIL_SETTINGS['EMAIL_TIMEOUT']
    DEFAULT_FROM_EMAIL = env.str('DEFAULT_FROM_EMAIL', 'noreply@localhost')
    SERVER_EMAIL = env.str('SERVER_EMAIL', DEFAULT_FROM_EMAIL)

    CELERY_BROKER_URL = env.str("REDIS_URL")
    CELERY_RESULT_BACKEND = env.str("REDIS_URL", CELERY_BROKER_URL)
    CELERY_TIMEZONE = "Europe/Warsaw"
    CELERY_TASK_TRACK_STARTED = True
    CELERY_TASK_TIME_LIMIT = 30 * 60

    CELERY_BEAT_SCHEDULE = {
        "clear-old-verification-tokens-every-night": {
            "task": "apps.users.tasks.clear_old_tokens",
            "schedule": crontab(hour=3, minute=0),
        },
    }


class Dev(Common):
    DEBUG = parse_env_bool('DEBUG', True)

    LOGGING = {
        'version': 1,
        'disable_existing_loggers': False,
        'handlers': {
            'console': {
                'class': 'logging.StreamHandler',
            },
            'console-fmt': {
                'class': 'logging.StreamHandler',
                'formatter': 'standard3',
            },
        },
        'formatters': {
            'standard3': {
                'format': '[%(asctime)s][%(levelname)s] %(name)s[:%(lineno)d]: %(message)s',
                'datefmt': '%Y-%m-%d %H:%M:%S',
            },
            'standard2': {
                'format': '%(asctime)s - %(levelname)s - %(filename)s[:%(lineno)d] - %(message)s'
            },
            'verbose': {
                'format': '{levelname} {asctime} {module} {process:d} {thread:d} {message}',
                'style': '{',
            },
        },
        'root': {'handlers': ['console-fmt'], 'level': 'DEBUG'},
        'level': 'DEBUG',
    }

    INSTALLED_APPS = Common.INSTALLED_APPS + [
        'django_extensions',
    ]

    ATTACHMENT_TIMESPAN = values.IntegerValue(
        environ_name="ATTACHMENT_TIMESPAN", environ_prefix=None, default=300
    )
    """
    .. __Timespan:

    Specifies how many secoNds after paste creation uploading of an imagge is allowed.
    """


class Prod(Common):
    DEBUG = False
    ALLOWED_HOSTS = env.list('ALLOWED_HOSTS', default=['proxy', 'backend'])


class CI(Common):
    EMAIL_BACKEND = 'django.core.mail.backends.locmem.EmailBackend'
    email_config = ''
    DATABASES = {
        'default': {
            'ENGINE': 'django.db.backends.postgresql',
            'NAME': values.Value(
                'semipaste', environ_name='POSTGRES_DB', environ_prefix=None
            ),
            'USER': values.Value(
                'postgres', environ_name='POSTGRES_USER', environ_prefix=None
            ),
            'PASSWORD': values.Value(
                'password', environ_name='POSTGRES_PASSWORD', environ_prefix=None
            ),
            'HOST': values.Value(
                'db', environ_name='POSTGRES_HOST', environ_prefix=None
            ),
            'PORT': 5432,
        }
    }


class Test(Common):
    DATABASES = {
        'default': {
            'ENGINE': 'django.db.backends.sqlite3',
            'NAME': ':memory:',
        }
    }
    MIGRATION_MODULES = {
        'users': None,
        'pastes': None,
        'reports': None,
        'core': None,
    }
    EMAIL_BACKEND = 'django.core.mail.backends.locmem.EmailBackend'
    PASSWORD_HASHERS = [
        'django.contrib.auth.hashers.MD5PasswordHasher',
    ]
    CELERY_TASK_ALWAYS_EAGER = True
    CELERY_TASK_EAGER_PROPAGATES = True
    CELERY_BROKER_URL = 'memory://'
    CELERY_RESULT_BACKEND = 'cache+memory://'

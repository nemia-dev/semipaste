# Standard Library
import os

# 3rd-Party
from celery import Celery

# set the default Django settings module for the 'celery' program.
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'project.settings')
os.environ.setdefault('DJANGO_CONFIGURATION', 'Dev')

# 3rd-Party
import configurations
configurations.setup()

from django.conf import settings

app = Celery(settings.APP_NAME)

app.config_from_object("django.conf:settings", namespace="CELERY")
app.autodiscover_tasks()

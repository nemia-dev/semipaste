# project/celery_app.py
import os

from celery import Celery
from configurations import importer

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "project.settings")
os.environ.setdefault("DJANGO_CONFIGURATION", "Dev")

importer.install()

app = Celery("semipaste")

app.config_from_object("django.conf:settings", namespace="CELERY")
app.autodiscover_tasks()

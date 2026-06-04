# Django
from django.apps import AppConfig


class PastesConfig(AppConfig):
    name = 'apps.pastes'

    def ready(self):
        import apps.pastes.signals

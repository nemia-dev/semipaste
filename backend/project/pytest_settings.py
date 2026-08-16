import os

os.environ.setdefault('DJANGO_CONFIGURATION', 'Test')
os.environ.setdefault('IS_TEST_RUN', '1')
os.environ['DJANGO_SETTINGS_MODULE'] = 'project.settings'

import configurations.importer

configurations.importer.install()

from project.settings import *  # noqa: F403

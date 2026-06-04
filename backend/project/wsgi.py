# Standard Library
import os

# 3rd-Party
from configurations.wsgi import get_wsgi_application

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'project.settings')
os.environ.setdefault("DJANGO_CONFIGURATION", "Dev")

application = get_wsgi_application()

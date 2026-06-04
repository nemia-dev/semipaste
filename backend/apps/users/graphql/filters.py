import strawberry_django
from strawberry import auto
from django.contrib.auth import get_user_model

User = get_user_model()


@strawberry_django.filter(User, lookups=True)
class UserFilter:
    id: auto
    username: auto
    description: auto
    is_superuser: auto
    first_name: auto
    last_name: auto

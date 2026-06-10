import strawberry_django
from django.contrib.auth import get_user_model
from strawberry import auto, relay

User = get_user_model()


@strawberry_django.type(User, name='AppUser')
class UserType(relay.Node):
    id: relay.NodeID[int]

    username: auto
    first_name: auto
    last_name: auto
    email: auto
    description: auto
    is_verified: auto
    is_superuser: auto

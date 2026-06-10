import strawberry
import strawberry_django
from strawberry import relay

from apps.users.graphql.filters import UserFilter
from apps.users.graphql.types import UserType


# @strawberry.type
# class UserQuery:
#     users: relay.Connection[UserType] = strawberry_django.field(
#         filters=UserFilter,
#         pagination=True,
#     )

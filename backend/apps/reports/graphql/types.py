import strawberry
import strawberry_django
from strawberry import auto, relay

from apps.pastes.graphql.types import PasteBinType
from apps.pastes.models import PasteBin
from apps.reports.models import Report
from apps.users.graphql.types import UserType
from apps.users.models import User


@strawberry_django.type(Report)
class PasteReportType(relay.Node):
    id: relay.NodeID[int]

    reason: auto
    author: UserType

    @strawberry.field
    def paste(self) -> PasteBinType | None:
        if not isinstance(self.content_object, PasteBin):
            return None

        return self.content_object


@strawberry_django.type(Report)
class UserReportType(relay.Node):
    id: relay.NodeID[int]

    reason: auto
    author: UserType

    @strawberry.field
    def user(self) -> UserType | None:
        if not isinstance(self.content_object, User):
            return None

        return self.content_object


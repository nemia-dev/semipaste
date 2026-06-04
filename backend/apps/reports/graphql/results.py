from typing import Annotated

import strawberry

from api.graphql.errors import (
    NotAuthenticatedError,
    OperationFailedError,
    ValidationError,
)
from apps.reports.graphql.errors import PasteNotFoundError
from apps.users.graphql.errors import UserNotFoundError


@strawberry.type
class PasteReported:
    message: str = "Paste reported successfully."


ReportPasteResult = Annotated[
    (
        PasteReported
        | PasteNotFoundError
        | NotAuthenticatedError
        | ValidationError
        | OperationFailedError
    ),
    strawberry.union("ReportPasteResult"),
]

@strawberry.type
class UserReported:
    message: str = "User reported successfully."


ReportUserResult = Annotated[
    (
        UserReported
        | NotAuthenticatedError
        | UserNotFoundError
        | ValidationError
        | OperationFailedError
    ),
    strawberry.union("ReportUserResult"),
]


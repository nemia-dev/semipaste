from typing import Annotated

import strawberry

from api.graphql.errors import (
    NotAuthenticatedError,
    OperationFailedError,
    PermissionDeniedError,
    ValidationError,
)
from apps.users.graphql.errors import (
    EmailAlreadyExistsError,
    EmailSendingError,
    InvalidEmailError,
    InvalidOrExpiredTokenError,
    PasswordsNotMatchError,
    UserAlreadyExistsError,
    UserNotFoundError,
)
from apps.users.graphql.types import UserType


@strawberry.type
class UserCreated:
    user: UserType
    message: str = "Account created. Check your mailbox."

    def __init__(self, user):
        self.user = user


@strawberry.type
class UserDeleted:
    message: str = "User deleted."


@strawberry.type
class PasswordTokenSent:
    message: str = "Password reset token sent."


@strawberry.type
class PasswordChanged:
    message: str = "Password changed."


@strawberry.type
class AccountVerified:
    message: str = "Account verified."


@strawberry.type
class PasswordResetRequested:
    message: str = "If this email exists, password reset instructions were sent."

AddUserResult = Annotated[
    (
        UserCreated

        | UserAlreadyExistsError
        | ValidationError
        | OperationFailedError

        | PasswordsNotMatchError
        | InvalidEmailError
        | EmailAlreadyExistsError

        | EmailSendingError
    ),
    strawberry.union("AddUserResult")
]

EditUserResult = Annotated[
    (
        UserType
        | NotAuthenticatedError
        | PermissionDeniedError
        | UserNotFoundError
        | UserAlreadyExistsError
        | InvalidEmailError
        | EmailAlreadyExistsError
        | ValidationError
        | OperationFailedError
    ),
    strawberry.union("EditUserResult")
]

DeleteUserResult = Annotated[
    (
        UserDeleted
        | UserNotFoundError
        | OperationFailedError
        | PermissionDeniedError
    ),
    strawberry.union("DeleteUserResult")
]

SendNewPasswordTokenResult = Annotated[
    (
        PasswordTokenSent

        | UserNotFoundError
        | OperationFailedError
    ),
    strawberry.union("SendNewPasswordTokenResult")
]

RequestPasswordResetResult = Annotated[
    (
        PasswordResetRequested
        | InvalidEmailError
        | OperationFailedError
    ),
    strawberry.union("RequestPasswordResetResult")
]

ResetPasswordResult = Annotated[
    (
        PasswordChanged

        | PasswordsNotMatchError
        | InvalidOrExpiredTokenError
        | ValidationError
    ),
    strawberry.union("ResetPasswordResult")
]


VerifyAccountResult = Annotated[
    (
        AccountVerified

        | InvalidOrExpiredTokenError
    ),
    strawberry.union("VerifyAccountResult")
]


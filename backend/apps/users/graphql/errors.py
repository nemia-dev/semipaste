import strawberry

from api.graphql.errors import Error
from django.utils.translation import gettext as _


@strawberry.type
class UserNotFoundError(Error):
    message: str = _("User with specified ID not found.")


@strawberry.type
class UserAlreadyExistsError(Error):
    message: str = _("User already exists.")


@strawberry.type
class EmailAlreadyExistsError(Error):
    message: str = _("Email already exists.")


@strawberry.type
class PasswordsNotMatchError(Error):
    message: str = _("Passwords do not match.")


@strawberry.type
class InvalidEmailError(Error):
    message: str = _("Invalid email address.")


@strawberry.type
class EmailSendingError(Error):
    message: str = _("Email failed to send.")


@strawberry.type
class InvalidOrExpiredTokenError(Error):
    message: str = _("Invalid or expired token.")

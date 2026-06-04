from strawberry import Info

from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError as DjangoValidationError
from django.core.validators import validate_email
from django.utils.html import escape, strip_tags

from api.graphql.errors import (
    NotAuthenticatedError,
    OperationFailedError,
    PermissionDeniedError,
    ValidationError,
)
from apps.users.graphql.errors import EmailAlreadyExistsError, InvalidEmailError, UserAlreadyExistsError
from apps.users.graphql.inputs import EditUserInput
from apps.users.graphql.errors import UserNotFoundError
from apps.users.graphql.results import EditUserResult

User = get_user_model()


def edit_user(info: Info, data_input: EditUserInput) -> EditUserResult:
    current_user = info.context.request.user

    if not current_user.is_authenticated:
        return NotAuthenticatedError()

    try:
        user = User.objects.get(pk=data_input.id)
    except User.DoesNotExist:
        return UserNotFoundError()

    if not current_user.is_superuser and current_user.pk != user.pk:
        return PermissionDeniedError(message="You cannot edit this user.")

    if data_input.username is not None:
        username = data_input.username.strip()

        if User.objects.exclude(pk=user.pk).filter(username=username).exists():
            return UserAlreadyExistsError()

        user.username = username

    if data_input.email is not None:
        email = data_input.email.strip().lower()

        try:
            validate_email(email)
        except DjangoValidationError:
            return InvalidEmailError()

        if User.objects.exclude(pk=user.pk).filter(email=email).exists():
            return EmailAlreadyExistsError()

        user.email = email

    if data_input.first_name is not None:
        user.first_name = data_input.first_name.strip()

    if data_input.last_name is not None:
        user.last_name = data_input.last_name.strip()

    if data_input.description is not None:
        user.description = strip_tags(escape(data_input.description))

    if data_input.password is not None:
        try:
            validate_password(data_input.password, user)
        except DjangoValidationError as error:
            return ValidationError(
                message=", ".join(error.messages),
            )

        user.set_password(data_input.password)

    try:
        user.save()
    except Exception as e:
        return OperationFailedError(exception=e)

    return user


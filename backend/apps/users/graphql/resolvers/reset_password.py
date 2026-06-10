from django.contrib.auth.password_validation import validate_password
from strawberry import Info

from api.graphql.errors import ValidationError
from apps.users.graphql.errors import PasswordsNotMatchError, InvalidOrExpiredTokenError
from apps.users.graphql.inputs import ResetPasswordInput
from apps.users.graphql.results import ResetPasswordResult, PasswordChanged
from apps.users.models import UserVerificationType
from apps.users.services.verification_tokens import get_valid_verification_token
from django.core.exceptions import ValidationError as DjangoValidationError


def reset_password(info: Info, data_input: ResetPasswordInput) -> ResetPasswordResult:
    if data_input.new_password != data_input.confirm_new_password:
        return PasswordsNotMatchError()

    verification = get_valid_verification_token(
        token=data_input.token,
        token_type=UserVerificationType.PASSWORD_RESET,
    )

    if verification is None:
        return InvalidOrExpiredTokenError()

    user = verification.user

    try:
        validate_password(data_input.new_password, user)
    except DjangoValidationError as error:
        return ValidationError(
            message=", ".join(error.messages),
        )

    user.set_password(data_input.new_password)
    user.save(update_fields=["password"])

    verification.mark_as_used()

    return PasswordChanged()


from datetime import timedelta
import logging

from django.contrib.auth import get_user_model
from django.core.exceptions import ValidationError as DjangoValidationError
from django.core.validators import validate_email
from strawberry import Info

from api.graphql.errors import OperationFailedError
from apps.users.graphql.errors import InvalidEmailError
from apps.users.graphql.inputs import RequestPasswordResetInput
from apps.users.graphql.results import RequestPasswordResetResult, PasswordResetRequested
from apps.users.models import UserVerificationType
from apps.users.services.verification_tokens import create_verification_token

logger = logging.getLogger(__name__)
User = get_user_model()


def request_password_reset(info: Info, data_input: RequestPasswordResetInput) -> RequestPasswordResetResult:
    email = data_input.email.strip().lower()

    try:
        validate_email(email)
    except DjangoValidationError:
        return InvalidEmailError()

    user = User.objects.filter(email=email).first()

    if user is not None:
        try:
            token = create_verification_token(
                user=user,
                token_type=UserVerificationType.PASSWORD_RESET,
                expires_in=timedelta(minutes=30),
            )

            user.email_user(
                subject="Password recovery",
                message=f"Here's your confirmation code: {token}",
                fail_silently=False,
            )
        except Exception as error:
            logger.exception("Unexpected error while requesting password reset.")
            return OperationFailedError(exception=error)

    return PasswordResetRequested()


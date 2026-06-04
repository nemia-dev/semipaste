from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError as DjangoValidationError
from django.core.validators import validate_email
from django.db import IntegrityError, transaction
from django.utils.crypto import get_random_string
from strawberry import Info

from api.graphql.errors import OperationFailedError, ValidationError
from apps.users.graphql.errors import (
    PasswordsNotMatchError,
    InvalidEmailError,
    UserAlreadyExistsError,
    EmailAlreadyExistsError, EmailSendingError
)
from apps.users.graphql.inputs import AddUserInput
from apps.users.graphql.results import AddUserResult, UserCreated
from apps.users.models import UserVerification

User = get_user_model()


def add_user(info: Info, input: AddUserInput) -> AddUserResult:

    username = input.username.strip()
    email = input.email.strip().lower()
    password = input.password
    confirm_password = input.confirm_password

    # 1. Quick Local Structural Checks
    if password != confirm_password:
        return PasswordsNotMatchError()

    # 2. Format Validation
    try:
        validate_email(email)
    except DjangoValidationError:
        return InvalidEmailError()

    # 3. Password Strength Validation (Maps neatly to your ValidationError object)
    try:
        validate_password(password)
    except Exception as error:
        # Pass the validation details directly back to the user safely
        return ValidationError(exception=error)

    # 4. Database Pre-Checks (Fails fast before opening transactions)
    if User.objects.filter(username=username).exists():
        return UserAlreadyExistsError()

    if User.objects.filter(email=email).exists():
        return EmailAlreadyExistsError()

    # 5. Database Writing Stage (Kept short and fast)
    try:
        with transaction.atomic():
            user = User.objects.create_user(
                username=username,
                email=email,
                password=password,
            )

            code = get_random_string(10)

            UserVerification.objects.create(
                user=user,
                verification_code=code,
                code_type="token",
            )
    except IntegrityError:
        return OperationFailedError(
            message="Could not create account because of a database conflict."
        )
    except Exception as e:
        return OperationFailedError(exception=e)

    # 6. Side Effects Stage (Outside transaction block)
    try:
        user.email_user(
            subject="Verification code",
            message=f"Your verification code {code}",
            fail_silently=False,
        )
    except Exception as email_error:
        return EmailSendingError(exception=email_error)

    return UserCreated(user=user)


from strawberry import Info

from gqlauth.models import UserStatus

from apps.users.graphql.errors import InvalidOrExpiredTokenError
from apps.users.graphql.inputs import VerifyAccountInput
from apps.users.graphql.results import AccountVerified, VerifyAccountResult
from apps.users.models import UserVerificationType
from apps.users.services.verification_tokens import get_valid_verification_token


def verify_account(info: Info, data_input: VerifyAccountInput) -> VerifyAccountResult:
    verification = get_valid_verification_token(
        token=data_input.token,
        token_type=UserVerificationType.ACCOUNT_ACTIVATION,
    )

    if verification is None:
        return InvalidOrExpiredTokenError()

    user = verification.user
    user.is_verified = True
    user.save(update_fields=["is_verified"])
    UserStatus.objects.update_or_create(user=user, defaults={"verified": True})

    verification.mark_as_used()

    return AccountVerified()


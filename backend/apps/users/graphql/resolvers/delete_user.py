import logging

from django.contrib.auth import get_user_model
from strawberry import Info

from api.graphql.errors import PermissionDeniedError, OperationFailedError
from apps.users.graphql.errors import UserNotFoundError
from apps.users.graphql.inputs import UserIdInput
from apps.users.graphql.results import DeleteUserResult, UserDeleted

logger = logging.getLogger(__name__)
User = get_user_model()


def delete_user(info: Info, input: UserIdInput) -> DeleteUserResult:
    if not info.context.request.user.is_superuser:
        return PermissionDeniedError()

    try:
        user = User.objects.get(pk=input.id)
    except User.DoesNotExist:
        return UserNotFoundError()
    except Exception as e:
        logger.exception("Unexpected error while deleting user.")
        return OperationFailedError(exception=e)

    try:
        user.delete()
    except Exception as e:
        logger.exception("Unexpected error while deleting user.")
        return OperationFailedError(exception=e)

    return UserDeleted()


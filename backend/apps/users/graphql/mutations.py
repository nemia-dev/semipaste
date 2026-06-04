import strawberry

from .resolvers.add_user import add_user
from .resolvers.delete_user import delete_user
from .resolvers.edit_user import edit_user
from .resolvers.request_password_reset import request_password_reset
from .resolvers.reset_password import reset_password
from .resolvers.verify_account import verify_account
from .results import AddUserResult, DeleteUserResult, EditUserResult, RequestPasswordResetResult, ResetPasswordResult, \
    VerifyAccountResult


@strawberry.type
class UserMutation:
    add_user: AddUserResult = strawberry.field(resolver=add_user)
    delete_user: DeleteUserResult = strawberry.field(resolver=delete_user)
    edit_user: EditUserResult = strawberry.field(resolver=edit_user)
    request_password_reset: RequestPasswordResetResult = strawberry.field(resolver=request_password_reset)
    reset_password: ResetPasswordResult = strawberry.field(resolver=reset_password)
    verify_account: VerifyAccountResult = strawberry.field(resolver=verify_account)

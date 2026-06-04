import strawberry


@strawberry.input
class UserIdInput:
    id: int


@strawberry.input
class AddUserInput:
    username: str
    password: str
    confirm_password: str
    email: str


@strawberry.input
class EditUserInput:
    id: int

    username: str | None = None
    first_name: str | None = None
    last_name: str | None = None
    email: str | None = None
    description: str | None = None
    password: str | None = None


@strawberry.input
class RequestPasswordResetInput:
    email: str


@strawberry.input
class ResetPasswordInput:
    token: str
    new_password: str
    confirm_new_password: str


@strawberry.input
class VerifyAccountInput:
    token: str

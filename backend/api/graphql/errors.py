import strawberry


@strawberry.interface
class Error:
    message: str

    def __init__(self, exception: Exception = None, message: str = None):
        if exception:
            self.message = str(exception)
        if message:
            self.message = message


@strawberry.type
class ValidationError(Error):
    message: str
    field: str | None = None

    def __init__(self, exception: Exception = None, field: str = None, message: str = None):
        super().__init__(exception, message)
        if field:
            self.field = field


@strawberry.type
class PermissionDeniedError(Error):
    message: str = "Permission denied."


@strawberry.type
class NotAuthenticatedError(Error):
    message: str = "Authentication required."


@strawberry.type
class OperationFailedError(Error):
    message: str = "Operation failed."

import strawberry

from api.graphql.errors import Error


@strawberry.type
class AttachmentUploadExpiredError(Error):
    message: str = "Attachment upload window has expired."


@strawberry.type
class AttachmentIsUploadingError(Error):
    message: str = "Attachment is uploading"


@strawberry.type
class InvalidAttachmentTokenError(Error):
    message: str = "Invalid attachment token."


@strawberry.type
class EmptyTagNameError(Error):
    message: str = "Tag name cannot be empty."


@strawberry.type
class PasteNotFoundError(Error):
    message: str = "Paste not found."


@strawberry.type
class TagAlreadyAssignedError(Error):
    message: str = "Tag is already assigned to this paste."


@strawberry.type
class PastePermissionDeniedError(Error):
    message: str = "You do not have permission to modify this paste."


@strawberry.type
class EmptyPasteTitleError(Error):
    message: str = "Paste title cannot be empty."


@strawberry.type
class EmptyPasteTextError(Error):
    message: str = "Paste text cannot be empty."


@strawberry.type
class AttachmentNotFoundError(Error):
    message: str = "Attachment not found."


@strawberry.type
class TagNotFoundError(Error):
    message: str = "Tag not found."

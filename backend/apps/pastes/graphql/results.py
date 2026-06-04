from typing import Annotated

import strawberry

from api.graphql.errors import (
    NotAuthenticatedError,
    OperationFailedError,
    PermissionDeniedError,
    ValidationError,
)
from apps.pastes.graphql.errors import (
    AttachmentNotFoundError,
    AttachmentUploadExpiredError,
    EmptyPasteTextError,
    EmptyPasteTitleError,
    EmptyTagNameError,
    InvalidAttachmentTokenError,
    PasteNotFoundError,
    PastePermissionDeniedError,
    TagAlreadyAssignedError,
    TagNotFoundError,
)
from apps.pastes.graphql.types import AttachmentType, PasteBinType, PasteRatingStatus, PasteTagType


@strawberry.type
class AttachmentUploaded:
    attachment: AttachmentType
    message: str = "Attachment uploaded successfully."


AttachmentUploadResult = Annotated[
    (
        AttachmentUploaded
        | AttachmentUploadExpiredError
        | InvalidAttachmentTokenError
        | OperationFailedError
    ),
    strawberry.union("AttachmentUploadResult"),
]


@strawberry.type
class TagAddedToPaste:
    tag: PasteTagType
    message: str = "Tag added to paste."


AddTagToPasteResult = Annotated[
    (
        TagAddedToPaste
        | PasteNotFoundError
        | EmptyTagNameError
        | TagAlreadyAssignedError
        | ValidationError
        | OperationFailedError
    ),
    strawberry.union("AddTagToPasteResult"),
]


@strawberry.type
class PasteRated:
    status: PasteRatingStatus
    message: str = "Paste rating saved."


@strawberry.type
class PasteRatingRemoved:
    status: PasteRatingStatus
    message: str = "Paste rating removed."


RatePasteResult = Annotated[
    (
        PasteRated
        | PasteNotFoundError
        | NotAuthenticatedError
        | ValidationError
        | OperationFailedError
    ),
    strawberry.union("RatePasteResult"),
]

RemovePasteRatingResult = Annotated[
    (
        PasteRatingRemoved
        | PasteNotFoundError
        | NotAuthenticatedError
        | OperationFailedError
    ),
    strawberry.union("RemovePasteRatingResult"),
]


@strawberry.type
class PasteCreated:
    paste: PasteBinType
    attachment_token: str
    message: str = "Paste created."


@strawberry.type
class PasteUpdated:
    paste: PasteBinType
    message: str = "Paste updated."


@strawberry.type
class PasteDeleted:
    message: str = "Paste deleted."


CreatePasteResult = Annotated[
    (
        PasteCreated
        | EmptyPasteTitleError
        | EmptyPasteTextError
        | ValidationError
        | OperationFailedError
    ),
    strawberry.union("CreatePasteResult"),
]

EditPasteResult = Annotated[
    (
        PasteUpdated
        | PasteNotFoundError
        | PastePermissionDeniedError
        | EmptyPasteTitleError
        | EmptyPasteTextError
        | ValidationError
        | OperationFailedError
    ),
    strawberry.union("EditPasteResult"),
]

DeletePasteResult = Annotated[
    (
        PasteDeleted
        | PasteNotFoundError
        | PastePermissionDeniedError
        | NotAuthenticatedError
        | OperationFailedError
    ),
    strawberry.union("DeletePasteResult"),
]


@strawberry.type
class AttachmentDeleted:
    message: str = "Attachment deleted."


DeleteAttachmentResult = Annotated[
    (
        AttachmentDeleted
        | AttachmentNotFoundError
        | NotAuthenticatedError
        | PermissionDeniedError
        | OperationFailedError
    ),
    strawberry.union("DeleteAttachmentResult"),
]


@strawberry.type
class TagDeleted:
    message: str = "Tag deleted."


DeleteTagResult = Annotated[
    (
        TagDeleted
        | TagNotFoundError
        | NotAuthenticatedError
        | PermissionDeniedError
        | OperationFailedError
    ),
    strawberry.union("DeleteTagResult"),
]


@strawberry.type
class TagRemovedFromPaste:
    message: str = "Tag removed from paste."


RemoveTagFromPasteResult = Annotated[
    (
        TagRemovedFromPaste
        | PasteNotFoundError
        | TagNotFoundError
        | NotAuthenticatedError
        | PermissionDeniedError
        | OperationFailedError
    ),
    strawberry.union("RemoveTagFromPasteResult"),
]


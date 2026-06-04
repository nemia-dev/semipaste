import strawberry
from strawberry.file_uploads import Upload

from apps.pastes.graphql.enums import RatingValue, PasteExpireOption


@strawberry.input
class AddAttachmentInput:
    token: str
    description: str
    image: Upload


@strawberry.input
class AddTagToPasteInput:
    paste_id: int
    tag_name: str


@strawberry.input
class AddPasteInput:
    title: str
    text: str
    visible: bool
    language: str


@strawberry.input
class RatePasteInput:
    paste_id: int
    value: RatingValue


@strawberry.input
class RemovePasteRatingInput:
    paste_id: int


@strawberry.input
class CreatePasteInput:
    title: str
    text: str
    expire_after: PasteExpireOption
    visible: bool = True
    language: str = "text"
    tags: list[str] = strawberry.field(default_factory=list)


@strawberry.input
class EditPasteInput:
    paste_id: int
    title: str | None = None
    text: str | None = None
    expire_after: PasteExpireOption | None = None
    visible: bool | None = None
    language: str | None = None
    tags: list[str] | None = None


@strawberry.input
class DeletePasteInput:
    paste_id: int


@strawberry.input
class DeleteAttachmentInput:
    attachment_id: int


@strawberry.input
class DeleteTagInput:
    tag_name: str


@strawberry.input
class RemoveTagFromPasteInput:
    paste_id: int
    tag_name: str


import strawberry

from .resolvers.create_paste import create_paste
from .resolvers.delete_attachment import delete_attachment
from .resolvers.delete_paste import delete_paste
from .resolvers.delete_tag import delete_tag
from .resolvers.edit_paste import edit_paste
from .resolvers.remove_tag_from_paste import remove_tag_from_paste
from .resolvers.add_attachment import add_attachment
from .resolvers.add_tag import add_tag_to_paste
from .resolvers.rate_paste import rate_paste
from .resolvers.remove_paste_rating import remove_paste_rating
from .results import CreatePasteResult, EditPasteResult, DeletePasteResult, RatePasteResult, RemovePasteRatingResult, \
    AttachmentUploadResult, DeleteAttachmentResult, AddTagToPasteResult, RemoveTagFromPasteResult, DeleteTagResult


@strawberry.type
class PasteBinMutation:
    create_paste: CreatePasteResult = strawberry.field(resolver=create_paste)
    edit_paste: EditPasteResult = strawberry.field(resolver=edit_paste)
    delete_paste: DeletePasteResult = strawberry.field(resolver=delete_paste)
    rate_paste: RatePasteResult = strawberry.field(resolver=rate_paste)
    remove_paste_rating: RemovePasteRatingResult = strawberry.field(resolver=remove_paste_rating)

    add_attachment: AttachmentUploadResult = strawberry.field(resolver=add_attachment)
    delete_attachment: DeleteAttachmentResult = strawberry.field(resolver=delete_attachment)

    add_tag_to_paste: AddTagToPasteResult = strawberry.field(resolver=add_tag_to_paste)
    remove_tag_from_paste: RemoveTagFromPasteResult = strawberry.field(resolver=remove_tag_from_paste)
    delete_tag: DeleteTagResult = strawberry.field(resolver=delete_tag)

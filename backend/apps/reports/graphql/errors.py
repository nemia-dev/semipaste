import strawberry

from api.graphql.errors import Error


@strawberry.type
class PasteNotFoundError(Error):
    message: str = "Reported paste not found."

import strawberry


@strawberry.input
class ReportPasteInput:
    paste_id: int
    reason: str


@strawberry.input
class ReportUserInput:
    user_id: int
    reason: str

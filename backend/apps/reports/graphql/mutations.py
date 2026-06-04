import strawberry
from .resolvers.report_paste import report_paste
from .resolvers.report_user import report_user
from .results import ReportPasteResult, ReportUserResult


@strawberry.type
class ReportMutation:

    report_paste: ReportPasteResult = strawberry.field(resolver=report_paste)
    report_user: ReportUserResult = strawberry.field(resolver=report_user)

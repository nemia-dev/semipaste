import strawberry
from strawberry import relay
from gqlauth.user import arg_mutations as mutations
from gqlauth.user.queries import UserQueries

from apps.pastes.graphql.mutations import PasteBinMutation
from apps.pastes.graphql.queries import LanguageQuery, PasteBinQuery
from apps.reports.graphql.mutations import ReportMutation
from apps.reports.graphql.queries import ReportQuery
from apps.users.graphql.mutations import UserMutation
from apps.users.graphql.queries import UserQuery


@strawberry.type
class Mutation(UserMutation, PasteBinMutation, ReportMutation):
    token_auth = mutations.ObtainJSONWebToken.field
    refresh_token = mutations.RefreshToken.field
    verify_token = mutations.VerifyToken.field


@strawberry.type
class Query(UserQuery, PasteBinQuery, LanguageQuery, ReportQuery, UserQueries):
    node: relay.Node = relay.node()


schema = strawberry.Schema(
    query=Query,
    mutation=Mutation,
)


from django.urls import path
from strawberry.django.views import GraphQLView

from .schema import schema

urlpatterns = [
    path(
        "v1/",
        GraphQLView.as_view(
            schema=schema,
            graphql_ide="graphiql",
            multipart_uploads_enabled=True,
        ),
        name="api-graphql",
    ),
]

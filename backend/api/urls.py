from django.urls import path
from django.views.decorators.csrf import csrf_exempt
from strawberry.django.views import GraphQLView

from .schema import schema

graphql_view = csrf_exempt(
    GraphQLView.as_view(
        schema=schema,
        graphql_ide='graphiql',
        multipart_uploads_enabled=True,
    )
)

urlpatterns = [
    path(
        'v1/',
        graphql_view,
        name='api-graphql',
    ),
]

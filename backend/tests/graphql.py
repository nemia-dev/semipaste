from types import SimpleNamespace

from django.contrib.auth.models import AnonymousUser
from django.test import RequestFactory, TestCase

from api.schema import schema


class StrawberryGraphQLTestCase(TestCase):
    def execute_graphql(self, query: str, variables: dict | None = None, user=None) -> dict:
        request = RequestFactory().post('/api/v1/')
        request.user = user or AnonymousUser()
        context = SimpleNamespace(request=request)

        result = schema.execute_sync(
            query,
            variable_values=variables,
            context_value=context,
        )

        if result.errors:
            self.fail('\n'.join(str(error) for error in result.errors))

        return result.data

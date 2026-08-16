import json

from django.test import TestCase
from gqlauth.models import UserStatus

from apps.users.models import User


class TestGraphQLHttpEndpoint(TestCase):
    def test_graphql_endpoint_serves_schema_queries(self) -> None:
        response = self.client.post(
            '/api/v1/',
            data=json.dumps(
                {
                    'query': '''
                    query {
                      languages {
                        value
                        label
                      }
                    }
                    '''
                }
            ),
            content_type='application/json',
        )

        payload = response.json()

        self.assertEqual(response.status_code, 200)
        self.assertIn('languages', payload['data'])
        self.assertGreater(len(payload['data']['languages']), 0)

    def test_wsgi_application_imports_under_test_configuration(self) -> None:
        from project.wsgi import application

        self.assertIsNotNone(application)

    def test_jwt_authenticates_protected_graphql_mutations(self) -> None:
        user = User.objects.create_user(
            username='jwt-user',
            email='jwt@example.com',
            password='secret123',
        )
        user.status.verified = True
        user.status.save(update_fields=['verified'])

        login_response = self.client.post(
            '/api/v1/',
            data=json.dumps(
                {
                    'query': '''
                    mutation Login($username: String!, $password: String!) {
                      tokenAuth(username: $username, password: $password) {
                        success
                        token { token }
                      }
                    }
                    ''',
                    'variables': {'username': user.username, 'password': 'secret123'},
                }
            ),
            content_type='application/json',
        )

        login_payload = login_response.json()['data']['tokenAuth']
        self.assertTrue(login_payload['success'])

        edit_response = self.client.post(
            '/api/v1/',
            data=json.dumps(
                {
                    'query': '''
                    mutation EditUser($input: EditUserInput!) {
                      editUser(dataInput: $input) {
                        __typename
                        ... on AppUser { firstName }
                      }
                    }
                    ''',
                    'variables': {'input': {'id': user.pk, 'firstName': 'JWT'}},
                }
            ),
            content_type='application/json',
            HTTP_AUTHORIZATION=f"JWT {login_payload['token']['token']}",
        )

        payload = edit_response.json()['data']['editUser']
        self.assertEqual(payload['__typename'], 'AppUser')
        self.assertEqual(payload['firstName'], 'JWT')

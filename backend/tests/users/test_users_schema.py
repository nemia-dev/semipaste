from apps.users.models import User
from tests.graphql import StrawberryGraphQLTestCase


class TestUsersSchema(StrawberryGraphQLTestCase):
    def setUp(self) -> None:
        self.user = User.objects.create_user(
            username='editor',
            email='editor@example.com',
            password='secret123',
            description='old description',
        )
        self.other_user = User.objects.create_user(
            username='other',
            email='other@example.com',
            password='secret123',
            description='',
        )
        self.superuser = User.objects.create_superuser(
            username='admin',
            email='admin@example.com',
            password='secret123',
            description='',
        )

    def test_edit_user_returns_updated_app_user(self) -> None:
        data = self.execute_graphql(
            '''
            mutation EditUser($input: EditUserInput!) {
              editUser(dataInput: $input) {
                __typename
                ... on AppUser {
                  username
                  firstName
                  lastName
                  email
                  description
                }
              }
            }
            ''',
            variables={
                'input': {
                    'id': self.user.pk,
                    'username': 'updated-user',
                    'firstName': 'Updated',
                    'lastName': 'Name',
                    'email': 'updated@example.com',
                    'description': '<b>safe</b>',
                }
            },
            user=self.user,
        )

        self.user.refresh_from_db()
        payload = data['editUser']

        self.assertEqual(payload['__typename'], 'AppUser')
        self.assertEqual(payload['username'], 'updated-user')
        self.assertEqual(payload['description'], '&lt;b&gt;safe&lt;/b&gt;')
        self.assertEqual(self.user.email, 'updated@example.com')

    def test_delete_user_requires_superuser(self) -> None:
        mutation = '''
        mutation DeleteUser($input: UserIdInput!) {
          deleteUser(input: $input) {
            __typename
            ... on PermissionDeniedError {
              message
            }
            ... on UserDeleted {
              message
            }
          }
        }
        '''

        regular_user_data = self.execute_graphql(
            mutation,
            variables={'input': {'id': self.other_user.pk}},
            user=self.user,
        )
        superuser_data = self.execute_graphql(
            mutation,
            variables={'input': {'id': self.other_user.pk}},
            user=self.superuser,
        )

        self.assertEqual(regular_user_data['deleteUser']['__typename'], 'PermissionDeniedError')
        self.assertEqual(regular_user_data['deleteUser']['message'], 'Permission denied.')
        self.assertEqual(superuser_data['deleteUser']['__typename'], 'UserDeleted')
        self.assertFalse(User.objects.filter(pk=self.other_user.pk).exists())

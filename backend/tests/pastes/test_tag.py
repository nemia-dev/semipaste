from apps.pastes.models import PasteBin
from apps.pastes.models import PasteTag
from apps.pastes.services.expiry import PasteExpireChoices
from apps.users.models import User
from tests.graphql import StrawberryGraphQLTestCase


class TestPasteTags(StrawberryGraphQLTestCase):
    def setUp(self) -> None:
        self.user = User.objects.create_user(
            username='author',
            email='author@example.com',
            password='secret123',
            description='',
        )
        self.superuser = User.objects.create_superuser(
            username='admin',
            email='admin@example.com',
            password='secret123',
            description='',
        )
        self.paste = PasteBin.objects.create(
            title='Tagged paste',
            text='Body',
            visible=True,
            expire_after=PasteExpireChoices.DAY,
            author=self.user,
        )

    def test_add_tag_to_paste_normalizes_tag_name(self) -> None:
        data = self.execute_graphql(
            '''
            mutation AddTag($input: AddTagToPasteInput!) {
              addTagToPaste(input: $input) {
                __typename
                ... on TagAddedToPaste {
                  message
                  tag {
                    name
                  }
                }
              }
            }
            ''',
            variables={'input': {'pasteId': self.paste.pk, 'tagName': 'Python'}},
            user=self.user,
        )

        payload = data['addTagToPaste']

        self.assertEqual(payload['__typename'], 'TagAddedToPaste')
        self.assertEqual(payload['message'], 'Tag added to paste.')
        self.assertEqual(payload['tag']['name'], 'python')
        self.assertEqual(list(self.paste.tags.values_list('name', flat=True)), ['python'])

    def test_delete_tag_requires_superuser(self) -> None:
        tag = PasteTag.objects.create(name='python')
        self.paste.tags.add(tag)

        mutation = '''
        mutation DeleteTag($input: DeleteTagInput!) {
          deleteTag(dataInput: $input) {
            __typename
            ... on PermissionDeniedError {
              message
            }
            ... on TagDeleted {
              message
            }
          }
        }
        '''

        regular_user_data = self.execute_graphql(
            mutation,
            variables={'input': {'tagName': 'python'}},
            user=self.user,
        )
        superuser_data = self.execute_graphql(
            mutation,
            variables={'input': {'tagName': 'python'}},
            user=self.superuser,
        )

        self.assertEqual(regular_user_data['deleteTag']['__typename'], 'PermissionDeniedError')
        self.assertEqual(
            regular_user_data['deleteTag']['message'],
            'Only superusers can delete tags globally.',
        )
        self.assertEqual(superuser_data['deleteTag']['__typename'], 'TagDeleted')
        self.assertFalse(PasteTag.objects.filter(name='python').exists())

    def test_remove_tag_from_paste_requires_owner(self) -> None:
        outsider = User.objects.create_user(
            username='outsider',
            email='outsider@example.com',
            password='secret123',
            description='',
        )
        tag = PasteTag.objects.create(name='python')
        self.paste.tags.add(tag)

        mutation = '''
        mutation RemoveTag($input: RemoveTagFromPasteInput!) {
          removeTagFromPaste(dataInput: $input) {
            __typename
            ... on PermissionDeniedError {
              message
            }
            ... on TagRemovedFromPaste {
              message
            }
          }
        }
        '''

        denied_data = self.execute_graphql(
            mutation,
            variables={'input': {'pasteId': self.paste.pk, 'tagName': 'python'}},
            user=outsider,
        )
        removed_data = self.execute_graphql(
            mutation,
            variables={'input': {'pasteId': self.paste.pk, 'tagName': 'python'}},
            user=self.user,
        )

        self.assertEqual(
            denied_data['removeTagFromPaste']['__typename'],
            'PermissionDeniedError',
        )
        self.assertEqual(
            denied_data['removeTagFromPaste']['message'],
            'You cannot edit this paste.',
        )
        self.assertEqual(
            removed_data['removeTagFromPaste']['__typename'],
            'TagRemovedFromPaste',
        )
        self.assertEqual(self.paste.tags.count(), 0)

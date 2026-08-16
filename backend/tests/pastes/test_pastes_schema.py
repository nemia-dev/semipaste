from datetime import timedelta

from django.utils import timezone

from apps.pastes.models import PasteBin
from apps.pastes.models import Rating
from apps.pastes.models import PasteTag
from apps.pastes.services.expiry import PasteExpireChoices
from apps.users.models import User
from tests.graphql import StrawberryGraphQLTestCase


class TestPasteSchema(StrawberryGraphQLTestCase):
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

    def test_active_paste_bins_returns_only_visible_non_expired_pastes(self) -> None:
        active_paste = PasteBin.objects.create(
            title='Visible paste',
            text='Body',
            visible=True,
            expire_after=PasteExpireChoices.DAY,
            author=self.user,
        )
        PasteBin.objects.create(
            title='Hidden paste',
            text='Body',
            visible=False,
            expire_after=PasteExpireChoices.DAY,
            author=self.user,
        )
        expired_paste = PasteBin.objects.create(
            title='Expired paste',
            text='Body',
            visible=True,
            expire_after=PasteExpireChoices.DAY,
            author=self.user,
        )
        PasteBin.objects.filter(pk=expired_paste.pk).update(
            expires_at=timezone.now() - timedelta(minutes=1),
        )

        data = self.execute_graphql(
            """
            query {
              activePasteBins {
                title
              }
            }
            """,
            user=self.user,
        )

        self.assertEqual(data['activePasteBins'], [{'title': active_paste.title}])

    def test_create_paste_returns_created_union_payload(self) -> None:
        data = self.execute_graphql(
            """
            mutation CreatePaste($input: CreatePasteInput!) {
              createPaste(dataInput: $input) {
                __typename
                ... on PasteCreated {
                  message
                  attachmentToken
                  paste {
                    title
                    text
                    visible
                    language
                    tags {
                      name
                    }
                  }
                }
              }
            }
            """,
            variables={
                'input': {
                    'title': 'GraphQL paste',
                    'text': 'Hello from Strawberry',
                    'expireAfter': 'DAY',
                    'visible': True,
                    'language': 'text',
                    'tags': ['Python', 'Api'],
                }
            },
            user=self.user,
        )

        payload = data['createPaste']

        self.assertEqual(payload['__typename'], 'PasteCreated')
        self.assertEqual(payload['message'], 'Paste created.')
        self.assertTrue(payload['attachmentToken'])
        self.assertEqual(payload['paste']['title'], 'GraphQL paste')
        self.assertEqual(
            {tag['name'] for tag in payload['paste']['tags']},
            {'api', 'python'},
        )
        self.assertTrue(PasteTag.objects.filter(name='python').exists())

    def test_admin_paste_bins_requires_superuser(self) -> None:
        PasteBin.objects.create(
            title='Visible paste',
            text='Body',
            visible=True,
            expire_after=PasteExpireChoices.DAY,
            author=self.user,
        )

        query = """
        query {
          adminPasteBins {
            title
          }
        }
        """

        regular_user_data = self.execute_graphql(query, user=self.user)
        superuser_data = self.execute_graphql(query, user=self.superuser)

        self.assertEqual(regular_user_data['adminPasteBins'], [])
        self.assertEqual(superuser_data['adminPasteBins'], [{'title': 'Visible paste'}])

    def test_expired_paste_bins_returns_only_expired_pastes(self) -> None:
        active_paste = PasteBin.objects.create(
            title='Active paste',
            text='Body',
            visible=True,
            expire_after=PasteExpireChoices.DAY,
            author=self.user,
        )
        expired_paste = PasteBin.objects.create(
            title='Expired paste',
            text='Body',
            visible=True,
            expire_after=PasteExpireChoices.DAY,
            author=self.user,
        )
        PasteBin.objects.filter(pk=expired_paste.pk).update(
            expires_at=timezone.now() - timedelta(minutes=1),
        )

        data = self.execute_graphql(
            """
            query {
              expiredPasteBins {
                title
              }
            }
            """,
            user=self.user,
        )

        self.assertEqual(data['expiredPasteBins'], [{'title': expired_paste.title}])
        self.assertTrue(PasteBin.objects.filter(pk=active_paste.pk).exists())

    def test_top_mode_orders_pastes_by_total_rating(self) -> None:
        lower_rated = PasteBin.objects.create(
            title='Lower rated',
            text='Body',
            visible=True,
            expire_after=PasteExpireChoices.DAY,
            author=self.user,
        )
        higher_rated = PasteBin.objects.create(
            title='Higher rated',
            text='Body',
            visible=True,
            expire_after=PasteExpireChoices.DAY,
            author=self.user,
        )
        other_user = User.objects.create_user(
            username='second-user',
            email='second-user@example.com',
            password='secret123',
            description='',
        )
        Rating.objects.create(
            paste=lower_rated,
            user=self.user,
            value=Rating.RatingValue.LIKE,
        )
        Rating.objects.create(
            paste=higher_rated,
            user=self.user,
            value=Rating.RatingValue.LIKE,
        )
        Rating.objects.create(
            paste=higher_rated,
            user=other_user,
            value=Rating.RatingValue.LIKE,
        )

        data = self.execute_graphql(
            """
            query {
              activePasteBins(mode: TOP, period: ALL) {
                title
              }
            }
            """,
            user=self.user,
        )

        self.assertEqual(
            data['activePasteBins'],
            [{'title': 'Higher rated'}, {'title': 'Lower rated'}],
        )

    def test_explore_pastes_filters_and_returns_sidebar_data(self) -> None:
        matching_paste = PasteBin.objects.create(
            title='Python drop',
            text='Python body',
            visible=True,
            language='python',
            expire_after=PasteExpireChoices.DAY,
            author=self.user,
        )
        matching_paste.tags.create(name='python')
        other_paste = PasteBin.objects.create(
            title='JavaScript drop',
            text='JavaScript body',
            visible=True,
            language='javascript',
            expire_after=PasteExpireChoices.DAY,
            author=self.superuser,
        )
        other_paste.tags.create(name='web')
        Rating.objects.create(
            paste=matching_paste,
            user=self.superuser,
            value=Rating.RatingValue.LIKE,
        )

        data = self.execute_graphql(
            """
            query ExplorePastes($language: String!, $tag: String!) {
              explorePastes(language: $language, tag: $tag) {
                pastes {
                  title
                  author {
                    username
                  }
                  ratingStatus {
                    likes
                  }
                }
                page
                pageSize
                totalCount
                totalPages
                trendingTags {
                  name
                  pasteCount
                }
                popularLanguages {
                  language
                  pasteCount
                }
                stats {
                  totalPastes
                  totalLikes
                  contributors
                }
                featuredPaste {
                  title
                }
              }
            }
            """,
            variables={'language': 'python', 'tag': 'python'},
            user=self.user,
        )

        explore = data['explorePastes']

        self.assertEqual(explore['totalCount'], 1)
        self.assertEqual(explore['page'], 1)
        self.assertEqual(explore['totalPages'], 1)
        self.assertEqual(explore['pastes'][0]['title'], matching_paste.title)
        self.assertEqual(explore['pastes'][0]['author'], {'username': self.user.username})
        self.assertEqual(explore['pastes'][0]['ratingStatus']['likes'], 1)
        self.assertEqual(explore['trendingTags'][0], {'name': 'python', 'pasteCount': 1})
        self.assertEqual(
            explore['popularLanguages'][0], {'language': 'javascript', 'pasteCount': 1}
        )
        self.assertEqual(explore['stats'], {'totalPastes': 2, 'totalLikes': 1, 'contributors': 2})
        self.assertEqual(explore['featuredPaste'], {'title': matching_paste.title})

    def test_explore_pastes_searches_by_title_or_author(self) -> None:
        title_match = PasteBin.objects.create(
            title='Unique search title',
            text='Body',
            visible=True,
            expire_after=PasteExpireChoices.DAY,
            author=self.user,
        )
        author_match_user = User.objects.create_user(
            username='search-author',
            email='search-author@example.com',
            password='secret123',
        )
        author_match = PasteBin.objects.create(
            title='Another paste',
            text='Body',
            visible=True,
            expire_after=PasteExpireChoices.DAY,
            author=author_match_user,
        )
        PasteBin.objects.create(
            title='Unrelated paste',
            text='Body',
            visible=True,
            expire_after=PasteExpireChoices.DAY,
            author=self.user,
        )

        query = """
        query ExplorePastes($search: String!) {
          explorePastes(search: $search) {
            pastes {
              title
            }
          }
        }
        """

        title_data = self.execute_graphql(query, variables={'search': 'unique search'})
        author_data = self.execute_graphql(query, variables={'search': 'search-author'})

        self.assertEqual(
            title_data['explorePastes']['pastes'],
            [{'title': title_match.title}],
        )
        self.assertEqual(
            author_data['explorePastes']['pastes'],
            [{'title': author_match.title}],
        )

    def test_edit_paste_updates_fields_and_tags(self) -> None:
        paste = PasteBin.objects.create(
            title='Original title',
            text='Original text',
            visible=True,
            expire_after=PasteExpireChoices.DAY,
            author=self.user,
        )

        data = self.execute_graphql(
            """
            mutation EditPaste($input: EditPasteInput!) {
              editPaste(dataInput: $input) {
                __typename
                ... on PasteUpdated {
                  message
                  paste {
                    title
                    text
                    visible
                    tags {
                      name
                    }
                  }
                }
              }
            }
            """,
            variables={
                'input': {
                    'pasteId': paste.pk,
                    'title': 'Updated title',
                    'text': 'Updated text',
                    'visible': False,
                    'tags': ['graphql'],
                }
            },
            user=self.user,
        )

        paste.refresh_from_db()
        payload = data['editPaste']

        self.assertEqual(payload['__typename'], 'PasteUpdated')
        self.assertEqual(payload['message'], 'Paste updated.')
        self.assertEqual(payload['paste']['title'], 'Updated title')
        self.assertEqual(payload['paste']['text'], 'Updated text')
        self.assertFalse(payload['paste']['visible'])
        self.assertEqual(payload['paste']['tags'], [{'name': 'graphql'}])
        self.assertEqual(list(paste.tags.values_list('name', flat=True)), ['graphql'])

    def test_delete_paste_blocks_non_owner_and_allows_owner(self) -> None:
        other_user = User.objects.create_user(
            username='outsider',
            email='outsider@example.com',
            password='secret123',
            description='',
        )
        paste = PasteBin.objects.create(
            title='To delete',
            text='Body',
            visible=True,
            expire_after=PasteExpireChoices.DAY,
            author=self.user,
        )

        mutation = """
        mutation DeletePaste($input: DeletePasteInput!) {
          deletePaste(dataInput: $input) {
            __typename
            ... on PastePermissionDeniedError {
              message
            }
            ... on PasteDeleted {
              message
            }
          }
        }
        """

        denied_data = self.execute_graphql(
            mutation,
            variables={'input': {'pasteId': paste.pk}},
            user=other_user,
        )
        deleted_data = self.execute_graphql(
            mutation,
            variables={'input': {'pasteId': paste.pk}},
            user=self.user,
        )

        self.assertEqual(
            denied_data['deletePaste']['__typename'],
            'PastePermissionDeniedError',
        )
        self.assertEqual(
            denied_data['deletePaste']['message'],
            'You do not have permission to modify this paste.',
        )
        self.assertEqual(deleted_data['deletePaste']['__typename'], 'PasteDeleted')
        self.assertFalse(PasteBin.objects.filter(pk=paste.pk).exists())

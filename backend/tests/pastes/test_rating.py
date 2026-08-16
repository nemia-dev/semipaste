from apps.pastes.models import PasteBin
from apps.pastes.models import Rating
from apps.pastes.services.expiry import PasteExpireChoices
from apps.users.models import User
from tests.graphql import StrawberryGraphQLTestCase


class TestPasteRatings(StrawberryGraphQLTestCase):
    def setUp(self) -> None:
        self.author = User.objects.create_user(
            username='author',
            email='author@example.com',
            password='secret123',
            description='',
        )
        self.user = User.objects.create_user(
            username='reader',
            email='reader@example.com',
            password='secret123',
            description='',
        )
        self.paste = PasteBin.objects.create(
            title='Rated paste',
            text='Body',
            visible=True,
            expire_after=PasteExpireChoices.DAY,
            author=self.author,
        )

    def test_rate_paste_requires_authentication(self) -> None:
        data = self.execute_graphql(
            '''
            mutation RatePaste($input: RatePasteInput!) {
              ratePaste(dataInput: $input) {
                __typename
                ... on NotAuthenticatedError {
                  message
                }
              }
            }
            ''',
            variables={'input': {'pasteId': self.paste.pk, 'value': 'LIKE'}},
        )

        payload = data['ratePaste']

        self.assertEqual(payload['__typename'], 'NotAuthenticatedError')
        self.assertEqual(payload['message'], 'You need to be logged in.')

    def test_rate_paste_returns_current_rating_status(self) -> None:
        data = self.execute_graphql(
            '''
            mutation RatePaste($input: RatePasteInput!) {
              ratePaste(dataInput: $input) {
                __typename
                ... on PasteRated {
                  message
                  status {
                    isRated
                    value
                    likes
                    dislikes
                    totalRating
                  }
                }
              }
            }
            ''',
            variables={'input': {'pasteId': self.paste.pk, 'value': 'LIKE'}},
            user=self.user,
        )

        payload = data['ratePaste']

        self.assertEqual(payload['__typename'], 'PasteRated')
        self.assertEqual(payload['message'], 'Paste rating saved.')
        self.assertEqual(
            payload['status'],
            {
                'isRated': True,
                'value': Rating.RatingValue.LIKE,
                'likes': 1,
                'dislikes': 0,
                'totalRating': 1,
            },
        )

    def test_remove_paste_rating_clears_existing_rating(self) -> None:
        Rating.objects.create(
            paste=self.paste,
            user=self.user,
            value=Rating.RatingValue.DISLIKE,
        )

        data = self.execute_graphql(
            '''
            mutation RemovePasteRating($input: RemovePasteRatingInput!) {
              removePasteRating(dataInput: $input) {
                __typename
                ... on PasteRatingRemoved {
                  message
                  status {
                    isRated
                    value
                    likes
                    dislikes
                    totalRating
                  }
                }
              }
            }
            ''',
            variables={'input': {'pasteId': self.paste.pk}},
            user=self.user,
        )

        payload = data['removePasteRating']

        self.assertEqual(payload['__typename'], 'PasteRatingRemoved')
        self.assertEqual(payload['message'], 'Paste rating removed.')
        self.assertEqual(payload['status']['isRated'], False)
        self.assertIsNone(payload['status']['value'])
        self.assertEqual(payload['status']['likes'], 0)
        self.assertEqual(payload['status']['dislikes'], 0)
        self.assertEqual(payload['status']['totalRating'], 0)

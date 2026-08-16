from apps.pastes.models import PasteBin
from apps.pastes.services.expiry import PasteExpireChoices
from apps.reports.models import Report
from apps.users.models import User
from tests.graphql import StrawberryGraphQLTestCase


class TestPasteReports(StrawberryGraphQLTestCase):
    def setUp(self) -> None:
        self.reporter = User.objects.create_user(
            username='reporter',
            email='reporter@example.com',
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
            title='Reported paste',
            text='Body',
            visible=True,
            expire_after=PasteExpireChoices.DAY,
            author=self.reporter,
        )

    def test_report_paste_requires_authentication(self) -> None:
        data = self.execute_graphql(
            '''
            mutation ReportPaste($input: ReportPasteInput!) {
              reportPaste(dataInput: $input) {
                __typename
                ... on NotAuthenticatedError {
                  message
                }
              }
            }
            ''',
            variables={'input': {'pasteId': self.paste.pk, 'reason': 'Spam'}},
        )

        payload = data['reportPaste']

        self.assertEqual(payload['__typename'], 'NotAuthenticatedError')
        self.assertEqual(payload['message'], 'You need to be logged in.')

    def test_report_paste_creates_report_and_exposes_it_to_superusers(self) -> None:
        mutation_data = self.execute_graphql(
            '''
            mutation ReportPaste($input: ReportPasteInput!) {
              reportPaste(dataInput: $input) {
                __typename
                ... on PasteReported {
                  message
                }
              }
            }
            ''',
            variables={'input': {'pasteId': self.paste.pk, 'reason': 'Spam'}},
            user=self.reporter,
        )
        query_data = self.execute_graphql(
            '''
            query {
              pasteReports {
                reason
                author {
                  username
                }
                paste {
                  title
                }
              }
            }
            ''',
            user=self.superuser,
        )

        self.assertEqual(mutation_data['reportPaste']['__typename'], 'PasteReported')
        self.assertEqual(mutation_data['reportPaste']['message'], 'Paste reported successfully.')
        self.assertEqual(Report.objects.count(), 1)
        self.assertEqual(
            query_data['pasteReports'],
            [
                {
                    'reason': 'Spam',
                    'author': {'username': 'reporter'},
                    'paste': {'title': 'Reported paste'},
                }
            ],
        )

from apps.reports.models import Report
from apps.users.models import User
from tests.graphql import StrawberryGraphQLTestCase


class TestUserReports(StrawberryGraphQLTestCase):
    def setUp(self) -> None:
        self.reporter = User.objects.create_user(
            username='reporter',
            email='reporter@example.com',
            password='secret123',
            description='',
        )
        self.reported_user = User.objects.create_user(
            username='target',
            email='target@example.com',
            password='secret123',
            description='',
        )
        self.superuser = User.objects.create_superuser(
            username='admin',
            email='admin@example.com',
            password='secret123',
            description='',
        )

    def test_report_user_creates_report(self) -> None:
        mutation_data = self.execute_graphql(
            '''
            mutation ReportUser($input: ReportUserInput!) {
              reportUser(dataInput: $input) {
                __typename
                ... on UserReported {
                  message
                }
              }
            }
            ''',
            variables={'input': {'userId': self.reported_user.pk, 'reason': 'Abuse'}},
            user=self.reporter,
        )
        query_data = self.execute_graphql(
            '''
            query {
              userReports {
                reason
                author {
                  username
                }
                user {
                  username
                }
              }
            }
            ''',
            user=self.superuser,
        )

        self.assertEqual(mutation_data['reportUser']['__typename'], 'UserReported')
        self.assertEqual(mutation_data['reportUser']['message'], 'User reported successfully.')
        self.assertEqual(Report.objects.count(), 1)
        self.assertEqual(
            query_data['userReports'],
            [
                {
                    'reason': 'Abuse',
                    'author': {'username': 'reporter'},
                    'user': {'username': 'target'},
                }
            ],
        )

    def test_user_reports_are_hidden_from_non_superusers(self) -> None:
        self.reported_user.reports.create(author=self.reporter, reason='Abuse')

        data = self.execute_graphql(
            '''
            query {
              userReports {
                reason
              }
            }
            ''',
            user=self.reporter,
        )

        self.assertEqual(data['userReports'], [])

from datetime import timedelta

from django.test import TestCase
from django.utils import timezone

from apps.pastes.models import PasteBin
from apps.pastes.services.expiry import PasteExpireChoices


class TestPasteBinModel(TestCase):
    def test_calculate_expires_at_returns_none_for_never(self) -> None:
        paste = PasteBin(
            title='Title test',
            text='Text test',
            expire_after=PasteExpireChoices.NEVER,
        )

        self.assertIsNone(paste.calculate_expires_at())

    def test_calculate_expires_at_uses_created_at(self) -> None:
        created_at = timezone.now()
        paste = PasteBin(
            title='Title test',
            text='Text test',
            created_at=created_at,
            expire_after=PasteExpireChoices.DAY,
        )

        self.assertEqual(
            paste.calculate_expires_at(),
            created_at + timedelta(days=1),
        )

    def test_save_sets_defaults_for_anonymous_paste(self) -> None:
        paste = PasteBin.objects.create(
            title='Title test',
            text='Text test',
            expire_after=PasteExpireChoices.NEVER,
        )

        self.assertEqual(paste.expire_after, PasteExpireChoices.WEEK)
        self.assertIsNotNone(paste.attachment_token)
        self.assertIsNotNone(paste.expires_at)

    def test_string_representation_uses_pk_and_title(self) -> None:
        paste = PasteBin(title='Title test', text='Text test')

        self.assertEqual(str(paste), 'None. Title test')

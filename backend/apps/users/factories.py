# Standard Library
from datetime import datetime

# Django
from django.utils import timezone

# 3rd-Party
import factory

# Local
from .models import User


class UserFactory(factory.django.DjangoModelFactory):
    class Meta:
        model = User

    username = factory.Faker("user_name", locale="pl_PL")
    first_name = factory.Faker("first_name", locale="pl_PL")
    last_name = factory.Faker("last_name", locale="pl_PL")
    email = factory.Faker("email", locale="pl_PL")

    password = factory.PostGenerationMethodCall("set_password", "password")

    date_joined = factory.LazyFunction(timezone.now)

    is_superuser = False
    is_staff = False
    is_verified = False


class SuperUserFactory(UserFactory):
    is_superuser = True
    is_staff = True
    is_verified = True

from django.contrib.auth.models import AnonymousUser
from jwt.exceptions import PyJWTError

from gqlauth.core.exceptions import TokenExpired
from gqlauth.jwt.types_ import TokenType
from gqlauth.settings import gqlauth_settings


class JWTAuthenticationMiddleware:
    """Authenticate requests that provide a valid ``Authorization: JWT`` header."""

    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        token = gqlauth_settings.JWT_TOKEN_FINDER(request)

        if token:
            try:
                request.user = TokenType.from_token(token).get_user_instance()
            except (TokenExpired, PyJWTError, ValueError, LookupError):
                request.user = AnonymousUser()

        return self.get_response(request)

import hashlib
import hmac
from datetime import timedelta

from django.conf import settings
from django.utils import timezone
from rest_framework import status
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from config.exceptions import error_body

from .models import ContactMessage
from .serializers import ContactSerializer

SUCCESS = {"status": "received", "message": "Thanks. Your message was received."}


def client_ip(request) -> str:
    if settings.TRUST_PROXY_HEADERS:
        forwarded = request.META.get("HTTP_X_FORWARDED_FOR", "")
        if forwarded:
            return forwarded.split(",")[0].strip()
    return request.META.get("REMOTE_ADDR", "")


def hash_ip(ip: str) -> str:
    """Store a keyed hash, never the raw address."""
    return hmac.new(settings.SECRET_KEY.encode(), ip.encode(), hashlib.sha256).hexdigest()


class ContactView(APIView):
    """POST /api/v1/contact/: validate, rate-limit, then store the message."""

    authentication_classes: list = []
    permission_classes = [AllowAny]

    def post(self, request):
        try:
            length = int(request.META.get("CONTENT_LENGTH") or 0)
        except ValueError:
            length = 0
        if length > settings.CONTACT_MAX_BODY_BYTES:
            return Response(
                error_body("payload_too_large", "The request is too large."),
                status=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
            )

        serializer = ContactSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        data = dict(serializer.validated_data)

        if data.pop("website", ""):
            # Bot filled the honeypot: accept silently, store nothing.
            return Response(SUCCESS, status=status.HTTP_202_ACCEPTED)

        ip_hash = hash_ip(client_ip(request))
        recent = ContactMessage.objects.filter(
            ip_hash=ip_hash, created_at__gte=timezone.now() - timedelta(hours=1)
        ).count()
        if recent >= settings.CONTACT_MAX_PER_HOUR:
            return Response(
                error_body("rate_limited", "Too many messages. Please try again later."),
                status=status.HTTP_429_TOO_MANY_REQUESTS,
            )

        ContactMessage.objects.create(**data, ip_hash=ip_hash)
        return Response(SUCCESS, status=status.HTTP_201_CREATED)

import logging

from rest_framework.exceptions import ValidationError
from rest_framework.response import Response
from rest_framework.views import exception_handler

logger = logging.getLogger(__name__)


def error_body(code: str, message: str, details: dict | None = None) -> dict:
    body = {"error": {"code": code, "message": message}}
    if details:
        body["error"]["details"] = details
    return body


def _flatten(data) -> dict:
    if isinstance(data, dict):
        return {k: [str(i) for i in (v if isinstance(v, list) else [v])] for k, v in data.items()}
    return {"non_field_errors": [str(i) for i in (data if isinstance(data, list) else [data])]}


def api_exception_handler(exc, context):
    """Return every API error in one consistent JSON shape, never a stack trace."""
    response = exception_handler(exc, context)
    if response is None:
        logger.exception("Unhandled API error")
        return Response(
            error_body("server_error", "Something went wrong on our side. Please try again later."),
            status=500,
        )
    if isinstance(exc, ValidationError):
        response.data = error_body(
            "validation_error", "Please correct the highlighted fields.", _flatten(exc.detail)
        )
    else:
        data = response.data
        detail = data.get("detail", "Request failed.") if isinstance(data, dict) else "Request failed."
        codes = {400: "bad_request", 404: "not_found", 405: "method_not_allowed", 413: "payload_too_large", 429: "rate_limited"}
        code = getattr(exc, "default_code", None)
        if code in (None, "error"):
            code = codes.get(response.status_code, "error")
        response.data = error_body(str(code), str(detail))
    return response

from django.db import connection
from django.http import JsonResponse
from django.views.decorators.http import require_GET


@require_GET
def health(request):
    """Minimal status. Reports database reachability without exposing details."""
    try:
        connection.ensure_connection()
        db_ok = True
    except Exception:  # noqa: BLE001 - deliberately generic
        db_ok = False
    return JsonResponse(
        {"status": "ok" if db_ok else "degraded", "database": "ok" if db_ok else "unavailable"},
        status=200 if db_ok else 503,
    )


def not_found(request, exception=None):
    return JsonResponse({"error": {"code": "not_found", "message": "Not found."}}, status=404)


def server_error(request):
    return JsonResponse(
        {"error": {"code": "server_error", "message": "Something went wrong on our side."}}, status=500
    )

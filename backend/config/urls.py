
from django.conf import settings
from django.contrib import admin
from django.http import JsonResponse
from django.urls import include, path

from . import views


def home(request):
    return JsonResponse({
        "message": "Sheva Portfolio API",
        "status": "ok",
    })


handler404 = "config.views.not_found"
handler500 = "config.views.server_error"


urlpatterns = [
    path("", home, name="home"),
    path(settings.ADMIN_URL, admin.site.urls),
    path("api/v1/health/", views.health, name="health"),
    path("api/v1/", include("apps.projects.urls")),
    path("api/v1/", include("apps.contact.urls")),
]

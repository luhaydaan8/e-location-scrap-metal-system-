from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response


@api_view(["GET"])
@permission_classes([AllowAny])
def api_root(request):
    """API root endpoint listing all available endpoints."""
    return Response(
        {
            "message": "Welcome to E-Location Scrap Metals API",
            "endpoints": {
                "profiles": "/api/profiles/",
                "scraps": "/api/scraps/",
                "requests": "/api/requests/",
                "notifications": "/api/notifications/",
                "favorites": "/api/favorites/",
                "ratings": "/api/ratings/",
                "pickup-schedules": "/api/pickup-schedules/",
                "admin-reports": "/api/admin-reports/",
                "admin": "/admin/",
            },
        }
    )


urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/", api_root, name="api-root"),
    path("api/", include("elocationapp.urls")),
    path("api-auth/", include("rest_framework.urls")),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)

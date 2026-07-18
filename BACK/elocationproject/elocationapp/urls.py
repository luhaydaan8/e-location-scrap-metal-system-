from django.urls import include, path
from rest_framework_simplejwt.views import TokenRefreshView
from .auth_views import LoginView, RegisterView, LogoutView

from .views import (
    AdminReportViewSet,
    FavoriteViewSet,
    NotificationViewSet,
    PickupScheduleViewSet,
    ProfileViewSet,
    RatingViewSet,
    RequestViewSet,
    ScrapItemViewSet,
)

app_name = "elocationapp"

urlpatterns = [
    # 🔑 AUTH
    path("login/", LoginView.as_view(), name='login'),
    path("register/", RegisterView.as_view(), name='register'),
    path("logout/", LogoutView.as_view(), name='logout'),
    path("token/refresh/", TokenRefreshView.as_view(), name='token_refresh'),

    # 👤 PROFILES
    path("profiles/", ProfileViewSet.as_view({"get": "list", "post": "create"}), name="profile-list"),
    path("profiles/<uuid:pk>/", ProfileViewSet.as_view({"get": "retrieve", "put": "update", "patch": "partial_update", "delete": "destroy"}), name="profile-detail"),
    path("profiles/me/", ProfileViewSet.as_view({"get": "me", "put": "me", "patch": "me"}), name="profile-me"),

    # 📦 SCRAP ITEMS
    path("scraps/", ScrapItemViewSet.as_view({"get": "list", "post": "create"}), name="scrapitem-list"),
    path("scraps/<uuid:pk>/", ScrapItemViewSet.as_view({"get": "retrieve", "put": "update", "patch": "partial_update", "delete": "destroy"}), name="scrapitem-detail"),

    # 📩 REQUESTS
    path("requests/", RequestViewSet.as_view({"get": "list", "post": "create"}), name="request-list"),
    path("requests/<uuid:pk>/", RequestViewSet.as_view({"get": "retrieve", "put": "update", "patch": "partial_update", "delete": "destroy"}), name="request-detail"),
    path("requests/<uuid:pk>/accept/", RequestViewSet.as_view({"post": "accept"}), name="request-accept"),
    path("requests/<uuid:pk>/reject/", RequestViewSet.as_view({"post": "reject"}), name="request-reject"),
    path("requests/<uuid:pk>/complete/", RequestViewSet.as_view({"post": "complete"}), name="request-complete"),

    # 🔔 NOTIFICATIONS
    path("notifications/", NotificationViewSet.as_view({"get": "list", "post": "create"}), name="notification-list"),
    path("notifications/<uuid:pk>/", NotificationViewSet.as_view({"get": "retrieve", "put": "update", "patch": "partial_update", "delete": "destroy"}), name="notification-detail"),
    path("notifications/<uuid:pk>/mark-read/", NotificationViewSet.as_view({"post": "mark_read"}), name="notification-mark-read"),
    path("notifications/mark-all-read/", NotificationViewSet.as_view({"post": "mark_all_read"}), name="notification-mark-all-read"),

    # ❤️ FAVORITES
    path("favorites/", FavoriteViewSet.as_view({"get": "list", "post": "create"}), name="favorite-list"),
    path("favorites/<uuid:pk>/", FavoriteViewSet.as_view({"get": "retrieve", "put": "update", "patch": "partial_update", "delete": "destroy"}), name="favorite-detail"),

    # ⭐ RATINGS
    path("ratings/", RatingViewSet.as_view({"get": "list", "post": "create"}), name="rating-list"),
    path("ratings/<uuid:pk>/", RatingViewSet.as_view({"get": "retrieve", "put": "update", "patch": "partial_update", "delete": "destroy"}), name="rating-detail"),

    # 🚚 PICKUP SCHEDULES
    path("pickup-schedules/", PickupScheduleViewSet.as_view({"get": "list", "post": "create"}), name="pickupschedule-list"),
    path("pickup-schedules/<uuid:pk>/", PickupScheduleViewSet.as_view({"get": "retrieve", "put": "update", "patch": "partial_update", "delete": "destroy"}), name="pickupschedule-detail"),
    path("pickup-schedules/<uuid:pk>/confirm/", PickupScheduleViewSet.as_view({"post": "confirm"}), name="pickupschedule-confirm"),
    path("pickup-schedules/<uuid:pk>/complete/", PickupScheduleViewSet.as_view({"post": "complete"}), name="pickupschedule-complete"),

    # 📊 ADMIN REPORTS
    path("admin-reports/", AdminReportViewSet.as_view({"get": "list", "post": "create"}), name="adminreport-list"),
    path("admin-reports/<uuid:pk>/", AdminReportViewSet.as_view({"get": "retrieve", "put": "update", "patch": "partial_update", "delete": "destroy"}), name="adminreport-detail"),
]

from django.contrib import admin

from .models import (
    AdminReport,
    Favorite,
    Notification,
    PickupSchedule,
    Profile,
    Rating,
    Request,
    ScrapItem,
    User,
)


@admin.register(Profile)
class ProfileAdmin(admin.ModelAdmin):
    list_display = (
        "user",
        "city",
        "region",
        "country",
        "is_verified",
        "created_at",
    )
    list_filter = ("is_verified", "country", "region", "city")
    search_fields = ("user__email", "city", "region")
    ordering = ("-created_at",)
    date_hierarchy = "created_at"
    readonly_fields = ("created_at", "updated_at")


@admin.register(ScrapItem)
class ScrapItemAdmin(admin.ModelAdmin):
    list_display = (
        "title",
        "seller",
        "category",
        "quantity",
        "unit",
        "price",
        "condition",
        "availability_status",
        "posted_date",
    )
    list_filter = ("category", "condition", "availability_status", "unit")
    search_fields = ("title", "description", "category", "location_name", "seller__email")
    ordering = ("-posted_date",)
    date_hierarchy = "posted_date"
    readonly_fields = ("created_at", "updated_at", "posted_date")


@admin.register(Request)
class RequestAdmin(admin.ModelAdmin):
    list_display = (
        "buyer",
        "scrap",
        "quantity_requested",
        "status",
        "request_date",
    )
    list_filter = ("status",)
    search_fields = ("buyer__email", "scrap__title", "message")
    ordering = ("-request_date",)
    date_hierarchy = "request_date"
    readonly_fields = ("created_at", "updated_at", "request_date")


@admin.register(Notification)
class NotificationAdmin(admin.ModelAdmin):
    list_display = (
        "user",
        "title",
        "notification_type",
        "is_read",
        "created_at",
    )
    list_filter = ("notification_type", "is_read")
    search_fields = ("user__email", "title", "message")
    ordering = ("-created_at",)
    readonly_fields = ("created_at",)


@admin.register(Favorite)
class FavoriteAdmin(admin.ModelAdmin):
    list_display = ("buyer", "scrap", "created_at")
    list_filter = ("created_at",)
    search_fields = ("buyer__email", "scrap__title")
    ordering = ("-created_at",)
    readonly_fields = ("created_at",)


@admin.register(Rating)
class RatingAdmin(admin.ModelAdmin):
    list_display = ("buyer", "seller", "scrap", "rating", "created_at")
    list_filter = ("rating",)
    search_fields = ("buyer__email", "seller__email", "scrap__title", "review")
    ordering = ("-created_at",)
    readonly_fields = ("created_at",)


@admin.register(PickupSchedule)
class PickupScheduleAdmin(admin.ModelAdmin):
    list_display = (
        "scrap",
        "pickup_date",
        "pickup_time",
        "pickup_address",
        "status",
        "created_at",
    )
    list_filter = ("status", "pickup_date")
    search_fields = ("scrap__title", "pickup_address", "notes")
    ordering = ("pickup_date", "pickup_time")
    date_hierarchy = "created_at"
    readonly_fields = ("created_at",)


@admin.register(AdminReport)
class AdminReportAdmin(admin.ModelAdmin):
    list_display = ("title", "admin", "report_type", "generated_at")
    list_filter = ("report_type",)
    search_fields = ("title", "description", "admin__email")
    ordering = ("-generated_at",)
    date_hierarchy = "generated_at"
    readonly_fields = ("generated_at",)


class ProfileInline(admin.StackedInline):
    model = Profile
    can_delete = False
    verbose_name_plural = "Profile"
    fields = (
        "address",
        "city",
        "region",
        "country",
        "latitude",
        "longitude",
        "bio",
        "is_verified",
    )

    def get_extra(self, request, obj=None, **kwargs):
        if obj is None or hasattr(obj, "profile"):
            return 0
        return 1

    def has_change_permission(self, request, obj=None):
        return True


@admin.register(User)
class CustomUserAdmin(admin.ModelAdmin):
    list_display = ("email", "full_name", "role", "is_staff", "is_active")
    list_filter = ("role", "is_staff", "is_active")
    search_fields = ("email", "full_name")
    inlines = (ProfileInline,)


admin.site.site_header = "E-Location Scrap Metals Administration"
admin.site.site_title = "E-Location Admin"
admin.site.index_title = "Welcome to E-Location Scrap Metals Admin"

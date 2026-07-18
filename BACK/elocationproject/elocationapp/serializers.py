from django.db.models import Avg
from rest_framework import serializers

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


class UserSerializer(serializers.ModelSerializer):
    """Serializer for the Django User model (read-only reference)."""

    class Meta:
        model = User
        fields = ["id", "email", "full_name", "role", "phone_number", "profile_picture"]
        read_only_fields = fields


class ProfileSerializer(serializers.ModelSerializer):
    """Serializer for the Profile model with nested User data."""

    user = UserSerializer(read_only=True)
    user_id = serializers.PrimaryKeyRelatedField(
        queryset=User.objects.all(),
        source="user",
        write_only=True,
        help_text="ID of the user this profile belongs to.",
    )
    average_rating = serializers.SerializerMethodField()

    class Meta:
        model = Profile
        fields = [
            "id",
            "user",
            "user_id",
            "address",
            "city",
            "region",
            "country",
            "latitude",
            "longitude",
            "bio",
            "is_verified",
            "average_rating",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["id", "is_verified", "created_at", "updated_at"]

    def get_average_rating(self, obj):
        ratings = Rating.objects.filter(seller=obj.user)
        if ratings.exists():
            avg = ratings.aggregate(avg=Avg("rating"))["avg"]
            return round(avg, 2) if avg else None
        return None

    def validate_phone(self, value):
        if value and not value.replace("+", "").replace("-", "").replace(" ", "").isdigit():
            raise serializers.ValidationError("Phone number must contain only digits, spaces, hyphens, or a leading plus sign.")
        return value

    def validate_latitude(self, value):
        if value is not None and (value < -90 or value > 90):
            raise serializers.ValidationError("Latitude must be between -90 and 90.")
        return value

    def validate_longitude(self, value):
        if value is not None and (value < -180 or value > 180):
            raise serializers.ValidationError("Longitude must be between -180 and 180.")
        return value


class ScrapItemSerializer(serializers.ModelSerializer):
    """Serializer for the ScrapItem model with nested seller info."""

    seller = UserSerializer(read_only=True)
    seller_id = serializers.PrimaryKeyRelatedField(
        queryset=User.objects.all(),
        source="seller",
        write_only=True,
        required=False,
        help_text="ID of the seller (auto-set from authenticated user).",
    )
    average_rating = serializers.SerializerMethodField()
    request_count = serializers.SerializerMethodField()

    class Meta:
        model = ScrapItem
        fields = [
            "id",
            "seller",
            "seller_id",
            "title",
            "description",
            "category",
            "quantity",
            "unit",
            "price",
            "condition",
            "image",
            "latitude",
            "longitude",
            "location_name",
            "availability_status",
            "posted_date",
            "average_rating",
            "request_count",
            "created_at",
            "updated_at",
        ]
        read_only_fields = [
            "id",
            "posted_date",
            "created_at",
            "updated_at",
        ]

    def get_average_rating(self, obj):
        ratings = obj.ratings.all()
        if ratings.exists():
            avg = ratings.aggregate(avg=Avg("rating"))["avg"]
            return round(avg, 2) if avg else None
        return None

    def get_request_count(self, obj):
        return obj.requests.count()

    def validate_price(self, value):
        if value < 0:
            raise serializers.ValidationError("Price cannot be negative.")
        return value

    def validate_quantity(self, value):
        if value < 1:
            raise serializers.ValidationError("Quantity must be at least 1.")
        return value

    def validate_latitude(self, value):
        if value is not None and (value < -90 or value > 90):
            raise serializers.ValidationError("Latitude must be between -90 and 90.")
        return value

    def validate_longitude(self, value):
        if value is not None and (value < -180 or value > 180):
            raise serializers.ValidationError("Longitude must be between -180 and 180.")
        return value


class NotificationSerializer(serializers.ModelSerializer):
    """Serializer for the Notification model."""

    user = UserSerializer(read_only=True)
    user_id = serializers.PrimaryKeyRelatedField(
        queryset=User.objects.all(),
        source="user",
        write_only=True,
        help_text="ID of the notification recipient.",
    )

    class Meta:
        model = Notification
        fields = [
            "id",
            "user",
            "user_id",
            "request",
            "title",
            "message",
            "is_read",
            "notification_type",
            "created_at",
        ]
        read_only_fields = ["id", "created_at"]


class FavoriteSerializer(serializers.ModelSerializer):
    """Serializer for the Favorite model with nested scrap info."""

    buyer = UserSerializer(read_only=True)
    buyer_id = serializers.PrimaryKeyRelatedField(
        queryset=User.objects.all(),
        source="buyer",
        write_only=True,
        help_text="ID of the buyer.",
    )
    scrap = ScrapItemSerializer(read_only=True)
    scrap_id = serializers.PrimaryKeyRelatedField(
        queryset=ScrapItem.objects.all(),
        source="scrap",
        write_only=True,
        help_text="ID of the scrap item.",
    )

    class Meta:
        model = Favorite
        fields = [
            "id",
            "buyer",
            "buyer_id",
            "scrap",
            "scrap_id",
            "created_at",
        ]
        read_only_fields = ["id", "created_at"]

    def validate(self, attrs):
        buyer = attrs.get("buyer") or self.context["request"].user
        scrap = attrs.get("scrap")
        if Favorite.objects.filter(buyer=buyer, scrap=scrap).exists():
            raise serializers.ValidationError({"scrap_id": "You have already favorited this item."})
        return attrs


class RatingSerializer(serializers.ModelSerializer):
    """Serializer for the Rating model with nested data."""

    buyer = UserSerializer(read_only=True)
    buyer_id = serializers.PrimaryKeyRelatedField(
        queryset=User.objects.all(),
        source="buyer",
        write_only=True,
        help_text="ID of the buyer giving the rating.",
    )
    seller = UserSerializer(read_only=True)
    seller_id = serializers.PrimaryKeyRelatedField(
        queryset=User.objects.all(),
        source="seller",
        write_only=True,
        help_text="ID of the seller being rated.",
    )
    scrap = ScrapItemSerializer(read_only=True)
    scrap_id = serializers.PrimaryKeyRelatedField(
        queryset=ScrapItem.objects.all(),
        source="scrap",
        write_only=True,
        help_text="ID of the scrap item.",
    )

    class Meta:
        model = Rating
        fields = [
            "id",
            "buyer",
            "buyer_id",
            "seller",
            "seller_id",
            "scrap",
            "scrap_id",
            "rating",
            "review",
            "created_at",
        ]
        read_only_fields = ["id", "created_at"]

    def validate_rating(self, value):
        if value < 1 or value > 5:
            raise serializers.ValidationError("Rating must be between 1 and 5.")
        return value

    def validate(self, attrs):
        buyer = attrs.get("buyer") or self.context["request"].user
        scrap = attrs.get("scrap")
        if Rating.objects.filter(buyer=buyer, scrap=scrap).exists():
            raise serializers.ValidationError({"scrap_id": "You have already rated this scrap item."})
        if hasattr(buyer, "profile") and buyer.profile.user_type != "buyer":
            raise serializers.ValidationError({"buyer_id": "Only buyers can submit ratings."})
        return attrs


class RequestSerializer(serializers.ModelSerializer):
    """Serializer for the Request model with nested data."""

    buyer = UserSerializer(read_only=True)
    buyer_id = serializers.PrimaryKeyRelatedField(
        queryset=User.objects.all(),
        source="buyer",
        write_only=True,
        help_text="ID of the buyer.",
    )
    seller = UserSerializer(read_only=True)
    seller_id = serializers.PrimaryKeyRelatedField(
        queryset=User.objects.all(),
        source="seller",
        write_only=True,
        required=False,
        help_text="ID of the seller.",
    )
    scrap = ScrapItemSerializer(read_only=True)
    scrap_id = serializers.PrimaryKeyRelatedField(
        queryset=ScrapItem.objects.all(),
        source="scrap",
        write_only=True,
        help_text="ID of the scrap item.",
    )

    class Meta:
        model = Request
        fields = [
            "id",
            "buyer",
            "buyer_id",
            "seller",
            "seller_id",
            "scrap",
            "scrap_id",
            "message",
            "quantity_requested",
            "status",
            "payment_status",
            "request_date",
            "approved_at",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["id", "status", "payment_status", "request_date", "approved_at", "created_at", "updated_at"]

    def validate_quantity_requested(self, value):
        if value < 1:
            raise serializers.ValidationError("Quantity requested must be at least 1.")
        return value

    def validate(self, attrs):
        scrap = attrs.get("scrap")
        quantity = attrs.get("quantity_requested")
        if scrap and quantity and quantity > scrap.quantity:
            raise serializers.ValidationError(
                {"quantity_requested": f"Requested quantity ({quantity}) exceeds available quantity ({scrap.quantity})."}
            )
        return attrs


class PickupScheduleSerializer(serializers.ModelSerializer):
    """Serializer for the PickupSchedule model."""

    scrap = ScrapItemSerializer(read_only=True)
    scrap_id = serializers.PrimaryKeyRelatedField(
        queryset=ScrapItem.objects.all(),
        source="scrap",
        write_only=True,
        help_text="ID of the scrap item for pickup.",
    )

    class Meta:
        model = PickupSchedule
        fields = [
            "id",
            "scrap",
            "scrap_id",
            "pickup_date",
            "pickup_time",
            "pickup_address",
            "latitude",
            "longitude",
            "status",
            "notes",
            "created_at",
        ]
        read_only_fields = ["id", "created_at"]

    def validate_latitude(self, value):
        if value is not None and (value < -90 or value > 90):
            raise serializers.ValidationError("Latitude must be between -90 and 90.")
        return value

    def validate_longitude(self, value):
        if value is not None and (value < -180 or value > 180):
            raise serializers.ValidationError("Longitude must be between -180 and 180.")
        return value

    def validate_pickup_date(self, value):
        from django.utils import timezone

        if value < timezone.now().date():
            raise serializers.ValidationError("Pickup date cannot be in the past.")
        return value


class AdminReportSerializer(serializers.ModelSerializer):
    """Serializer for the AdminReport model."""

    admin = UserSerializer(read_only=True)
    admin_id = serializers.PrimaryKeyRelatedField(
        queryset=User.objects.all(),
        source="admin",
        write_only=True,
        help_text="ID of the admin generating the report.",
    )

    class Meta:
        model = AdminReport
        fields = [
            "id",
            "admin",
            "admin_id",
            "title",
            "description",
            "report_type",
            "generated_at",
        ]
        read_only_fields = ["id", "generated_at"]

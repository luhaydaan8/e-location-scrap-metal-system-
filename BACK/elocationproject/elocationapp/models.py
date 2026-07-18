import uuid
from django.conf import settings
from django.core.validators import MaxValueValidator, MinValueValidator
from django.db import models
from django.contrib.auth.models import AbstractBaseUser, BaseUserManager, PermissionsMixin

class CustomUserManager(BaseUserManager):
    def create_user(self, email, password=None, **extra_fields):
        if not email:
            raise ValueError('The Email field must be set')
        email = self.normalize_email(email)
        user = self.model(email=email, **extra_fields)
        user.set_password(password)
        user.save(using=self._db)
        return user

    def create_superuser(self, email, password=None, **extra_fields):
        extra_fields.setdefault('is_staff', True)
        extra_fields.setdefault('is_superuser', True)
        extra_fields.setdefault('role', 'Admin')
        return self.create_user(email, password, **extra_fields)

class User(AbstractBaseUser, PermissionsMixin):
    class RoleChoices(models.TextChoices):
        ADMIN = 'Admin', 'Admin'
        SELLER = 'Seller', 'Seller'
        BUYER = 'Buyer', 'Buyer'

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    full_name = models.CharField(max_length=255)
    email = models.EmailField(unique=True)
    phone_number = models.CharField(max_length=20, blank=True, default="")
    role = models.CharField(max_length=10, choices=RoleChoices.choices, default=RoleChoices.BUYER)
    profile_picture = models.ImageField(upload_to="profile_pictures/", blank=True, null=True)
    date_joined = models.DateTimeField(auto_now_add=True)
    is_active = models.BooleanField(default=True)
    is_staff = models.BooleanField(default=False)
    is_superuser = models.BooleanField(default=False)

    objects = CustomUserManager()

    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['full_name']

    class Meta:
        verbose_name = "User"
        verbose_name_plural = "Users"

    def __str__(self):
        return self.email

class Profile(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="profile",
        verbose_name="User",
        help_text="The user this profile belongs to.",
    )
    address = models.CharField(
        max_length=255,
        blank=True,
        default="",
        verbose_name="Address",
        help_text="Street address.",
    )
    city = models.CharField(
        max_length=100,
        blank=True,
        default="",
        verbose_name="City",
        help_text="City of residence.",
    )
    region = models.CharField(
        max_length=100,
        blank=True,
        default="",
        verbose_name="Region",
        help_text="State or region.",
    )
    country = models.CharField(
        max_length=100,
        blank=True,
        default="",
        verbose_name="Country",
        help_text="Country of residence.",
    )
    latitude = models.FloatField(
        blank=True,
        null=True,
        verbose_name="Latitude",
        help_text="Geographic latitude coordinate.",
    )
    longitude = models.FloatField(
        blank=True,
        null=True,
        verbose_name="Longitude",
        help_text="Geographic longitude coordinate.",
    )
    bio = models.TextField(
        blank=True,
        default="",
        verbose_name="Bio",
        help_text="Short biography or description.",
    )
    is_verified = models.BooleanField(
        default=False,
        verbose_name="Is Verified",
        help_text="Whether the user identity has been verified.",
    )
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="Created At")
    updated_at = models.DateTimeField(auto_now=True, verbose_name="Updated At")

    class Meta:
        verbose_name = "Profile"
        verbose_name_plural = "Profiles"
        ordering = ["-created_at"]

    def __str__(self):
        return f"Profile: {self.user.email}"


class ScrapItem(models.Model):
    class Condition(models.TextChoices):
        NEW = "new", "New"
        LIKE_NEW = "like_new", "Like New"
        GOOD = "good", "Good"
        FAIR = "fair", "Fair"
        POOR = "poor", "Poor"

    class AvailabilityStatus(models.TextChoices):
        AVAILABLE = "available", "Available"
        RESERVED = "reserved", "Reserved"
        SOLD = "sold", "Sold"

    class Unit(models.TextChoices):
        KG = "kg", "Kilogram"
        TON = "ton", "Ton"
        PIECE = "piece", "Piece"
        BUNDLE = "bundle", "Bundle"
        LITER = "liter", "Liter"

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    seller = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="scrap_items",
        verbose_name="Seller",
        help_text="The seller who posted this scrap item.",
    )
    title = models.CharField(
        max_length=200,
        verbose_name="Title",
        help_text="Short title for the scrap item.",
    )
    description = models.TextField(
        verbose_name="Description",
        help_text="Detailed description of the scrap item.",
    )
    category = models.CharField(
        max_length=100,
        verbose_name="Category",
        help_text="Category of scrap metal (e.g., copper, aluminum, steel).",
    )
    quantity = models.PositiveIntegerField(
        verbose_name="Quantity",
        help_text="Quantity available.",
        validators=[MinValueValidator(1)],
    )
    unit = models.CharField(
        max_length=10,
        choices=Unit.choices,
        default=Unit.KG,
        verbose_name="Unit",
        help_text="Unit of measurement.",
    )
    price = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        verbose_name="Price",
        help_text="Price per unit.",
        validators=[MinValueValidator(0)],
    )
    condition = models.CharField(
        max_length=10,
        choices=Condition.choices,
        default=Condition.GOOD,
        verbose_name="Condition",
        help_text="Condition of the scrap item.",
    )
    image = models.ImageField(
        upload_to="scrap_images/",
        blank=True,
        null=True,
        verbose_name="Image",
        help_text="Upload an image of the scrap item.",
    )
    latitude = models.FloatField(
        verbose_name="Latitude",
        help_text="Geographic latitude coordinate of the item location.",
    )
    longitude = models.FloatField(
        verbose_name="Longitude",
        help_text="Geographic longitude coordinate of the item location.",
    )
    location_name = models.CharField(
        max_length=255,
        verbose_name="Location Name",
        help_text="Human-readable location name or address.",
    )
    availability_status = models.CharField(
        max_length=10,
        choices=AvailabilityStatus.choices,
        default=AvailabilityStatus.AVAILABLE,
        verbose_name="Availability Status",
        help_text="Current availability status of the item.",
    )
    posted_date = models.DateField(
        auto_now_add=True,
        verbose_name="Posted Date",
        help_text="Date the item was posted.",
    )
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="Created At")
    updated_at = models.DateTimeField(auto_now=True, verbose_name="Updated At")

    class Meta:
        verbose_name = "Scrap Item"
        verbose_name_plural = "Scrap Items"
        ordering = ["-posted_date"]
        indexes = [
            models.Index(fields=["category"], name="idx_scrap_category"),
            models.Index(fields=["availability_status"], name="idx_scrap_status"),
            models.Index(fields=["latitude", "longitude"], name="idx_scrap_coords"),
        ]

    def __str__(self):
        return f"{self.title} ({self.category})"


class Request(models.Model):
    class Status(models.TextChoices):
        PENDING = "pending", "Pending"
        APPROVED = "approved", "Approved"
        REJECTED = "rejected", "Rejected"
        EXPIRED = "expired", "Expired"
        COMPLETED = "completed", "Completed"

    class PaymentStatus(models.TextChoices):
        PENDING = "pending", "Pending Payment"
        PAID = "paid", "Paid"
        EXPIRED = "expired", "Expired"

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    buyer = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="requests",
        verbose_name="Buyer",
        help_text="The buyer making this request.",
    )
    seller = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="received_requests",
        verbose_name="Seller",
        null=True,
        help_text="The seller receiving this request.",
    )
    scrap = models.ForeignKey(
        ScrapItem,
        on_delete=models.CASCADE,
        related_name="requests",
        verbose_name="Scrap Item",
        help_text="The scrap item being requested.",
    )
    message = models.TextField(
        blank=True,
        default="",
        verbose_name="Message",
        help_text="Optional message from the buyer.",
    )
    quantity_requested = models.PositiveIntegerField(
        verbose_name="Quantity Requested",
        help_text="Quantity requested by the buyer.",
        validators=[MinValueValidator(1)],
    )
    status = models.CharField(
        max_length=15,
        choices=Status.choices,
        default=Status.PENDING,
        verbose_name="Status",
        help_text="Current status of the request.",
    )
    payment_status = models.CharField(
        max_length=15,
        choices=PaymentStatus.choices,
        default=PaymentStatus.PENDING,
        verbose_name="Payment Status",
        help_text="Current payment status.",
    )
    request_date = models.DateTimeField(
        auto_now_add=True,
        verbose_name="Request Date",
        help_text="Date and time the request was made.",
    )
    approved_at = models.DateTimeField(
        null=True,
        blank=True,
        verbose_name="Approved At",
        help_text="Date and time the request was approved.",
    )
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="Created At")
    updated_at = models.DateTimeField(auto_now=True, verbose_name="Updated At")

    class Meta:
        verbose_name = "Request"
        verbose_name_plural = "Requests"
        ordering = ["-request_date"]
        indexes = [
            models.Index(fields=["status"], name="idx_request_status"),
        ]

    def __str__(self):
        return f"Request by {self.buyer.email} for {self.scrap.title}"


class Notification(models.Model):
    class NotificationType(models.TextChoices):
        REQUEST = "request", "Request"
        STATUS_UPDATE = "status_update", "Status Update"
        PICKUP = "pickup", "Pickup"
        RATING = "rating", "Rating"
        SYSTEM = "system", "System"
        FAVORITE = "favorite", "Favorite"

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="notifications",
        verbose_name="User",
        help_text="The user receiving this notification.",
    )
    request = models.ForeignKey(
        Request,
        on_delete=models.SET_NULL,
        blank=True,
        null=True,
        related_name="notifications",
        verbose_name="Request",
        help_text="Related request, if applicable.",
    )
    title = models.CharField(
        max_length=200,
        verbose_name="Title",
        help_text="Notification title.",
    )
    message = models.TextField(
        verbose_name="Message",
        help_text="Notification message body.",
    )
    is_read = models.BooleanField(
        default=False,
        verbose_name="Is Read",
        help_text="Whether the notification has been read.",
    )
    notification_type = models.CharField(
        max_length=15,
        choices=NotificationType.choices,
        default=NotificationType.SYSTEM,
        verbose_name="Notification Type",
        help_text="Type of notification.",
    )
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="Created At")

    class Meta:
        verbose_name = "Notification"
        verbose_name_plural = "Notifications"
        ordering = ["-created_at"]
        indexes = [
            models.Index(fields=["is_read"], name="idx_notif_read"),
        ]

    def __str__(self):
        return f"Notification for {self.user.email}: {self.title}"


class Favorite(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    buyer = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="favorites",
        verbose_name="Buyer",
        help_text="The buyer who favorited this item.",
    )
    scrap = models.ForeignKey(
        ScrapItem,
        on_delete=models.CASCADE,
        related_name="favorites",
        verbose_name="Scrap Item",
        help_text="The favorited scrap item.",
    )
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="Created At")

    class Meta:
        verbose_name = "Favorite"
        verbose_name_plural = "Favorites"
        ordering = ["-created_at"]
        constraints = [
            models.UniqueConstraint(
                fields=["buyer", "scrap"],
                name="unique_buyer_scrap_favorite",
            )
        ]

    def __str__(self):
        return f"{self.buyer.email} favorited {self.scrap.title}"


class Rating(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    buyer = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="ratings_given",
        verbose_name="Buyer",
        help_text="The buyer giving the rating.",
    )
    seller = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="ratings_received",
        verbose_name="Seller",
        help_text="The seller being rated.",
    )
    scrap = models.ForeignKey(
        ScrapItem,
        on_delete=models.CASCADE,
        related_name="ratings",
        verbose_name="Scrap Item",
        help_text="The scrap item related to this rating.",
    )
    rating = models.PositiveSmallIntegerField(
        verbose_name="Rating",
        help_text="Rating from 1 to 5.",
        validators=[MinValueValidator(1), MaxValueValidator(5)],
    )
    review = models.TextField(
        blank=True,
        default="",
        verbose_name="Review",
        help_text="Optional written review.",
    )
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="Created At")

    class Meta:
        verbose_name = "Rating"
        verbose_name_plural = "Ratings"
        ordering = ["-created_at"]
        constraints = [
            models.UniqueConstraint(
                fields=["buyer", "scrap"],
                name="unique_buyer_scrap_rating",
            )
        ]

    def __str__(self):
        return f"{self.buyer.email} rated {self.seller.email}: {self.rating}/5"


class PickupSchedule(models.Model):
    class Status(models.TextChoices):
        SCHEDULED = "scheduled", "Scheduled"
        CONFIRMED = "confirmed", "Confirmed"
        COMPLETED = "completed", "Completed"
        CANCELLED = "cancelled", "Cancelled"

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    scrap = models.ForeignKey(
        ScrapItem,
        on_delete=models.CASCADE,
        related_name="pickup_schedules",
        verbose_name="Scrap Item",
        help_text="The scrap item for pickup.",
    )
    pickup_date = models.DateField(
        verbose_name="Pickup Date",
        help_text="Scheduled date for pickup.",
    )
    pickup_time = models.TimeField(
        verbose_name="Pickup Time",
        help_text="Scheduled time for pickup.",
    )
    pickup_address = models.CharField(
        max_length=255,
        verbose_name="Pickup Address",
        help_text="Address for pickup.",
    )
    latitude = models.FloatField(
        blank=True,
        null=True,
        verbose_name="Latitude",
        help_text="Geographic latitude of the pickup location.",
    )
    longitude = models.FloatField(
        blank=True,
        null=True,
        verbose_name="Longitude",
        help_text="Geographic longitude of the pickup location.",
    )
    status = models.CharField(
        max_length=10,
        choices=Status.choices,
        default=Status.SCHEDULED,
        verbose_name="Status",
        help_text="Current pickup status.",
    )
    notes = models.TextField(
        blank=True,
        default="",
        verbose_name="Notes",
        help_text="Additional notes for the pickup.",
    )
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="Created At")

    class Meta:
        verbose_name = "Pickup Schedule"
        verbose_name_plural = "Pickup Schedules"
        ordering = ["pickup_date", "pickup_time"]

    def __str__(self):
        return f"Pickup for {self.scrap.title} on {self.pickup_date}"


class AdminReport(models.Model):
    class ReportType(models.TextChoices):
        USER_ACTIVITY = "user_activity", "User Activity"
        SALES = "sales", "Sales"
        SYSTEM = "system", "System"
        FEEDBACK = "feedback", "Feedback"
        GENERAL = "general", "General"

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    admin = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="admin_reports",
        verbose_name="Admin",
        help_text="The admin who generated this report.",
    )
    title = models.CharField(
        max_length=200,
        verbose_name="Title",
        help_text="Report title.",
    )
    description = models.TextField(
        verbose_name="Description",
        help_text="Detailed description of the report.",
    )
    report_type = models.CharField(
        max_length=15,
        choices=ReportType.choices,
        default=ReportType.GENERAL,
        verbose_name="Report Type",
        help_text="Type of report.",
    )
    generated_at = models.DateTimeField(
        auto_now_add=True,
        verbose_name="Generated At",
        help_text="Date and time the report was generated.",
    )

    class Meta:
        verbose_name = "Admin Report"
        verbose_name_plural = "Admin Reports"
        ordering = ["-generated_at"]

    def __str__(self):
        return f"Report: {self.title} ({self.report_type})"

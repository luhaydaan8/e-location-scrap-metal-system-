import re

with open('/home/tukuf-jr/E-LOCATION/BACK/elocationproject/elocationapp/models.py', 'r') as f:
    content = f.read()

new_models = """import uuid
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
    latitude = models.DecimalField(
        max_digits=9,
        decimal_places=6,
        blank=True,
        null=True,
        verbose_name="Latitude",
        help_text="Geographic latitude coordinate.",
    )
    longitude = models.DecimalField(
        max_digits=9,
        decimal_places=6,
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
"""

# Replace from 'import uuid' to end of Profile class
content = re.sub(r'import uuid.*?def __str__\(self\):\n\s+return f"Profile: \{self\.user\.username\}"\n', new_models, content, flags=re.DOTALL)
content = re.sub(r'self\.buyer\.username', 'self.buyer.email', content)
content = re.sub(r'self\.seller\.username', 'self.seller.email', content)
content = re.sub(r'self\.user\.username', 'self.user.email', content)

with open('/home/tukuf-jr/E-LOCATION/BACK/elocationproject/elocationapp/models.py', 'w') as f:
    f.write(content)

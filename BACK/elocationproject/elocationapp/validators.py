from django.core.exceptions import ValidationError


def validate_phone_number(value):
    """Validate that the phone number contains only valid characters."""
    cleaned = value.replace("+", "").replace("-", "").replace(" ", "")
    if not cleaned.isdigit():
        raise ValidationError(
            "Phone number must contain only digits, spaces, hyphens, or a leading plus sign."
        )
    if len(cleaned) < 7:
        raise ValidationError("Phone number must be at least 7 digits long.")


def validate_latitude(value):
    """Validate latitude is within valid range (-90 to 90)."""
    if value is not None and (value < -90 or value > 90):
        raise ValidationError("Latitude must be between -90 and 90.")


def validate_longitude(value):
    """Validate longitude is within valid range (-180 to 180)."""
    if value is not None and (value < -180 or value > 180):
        raise ValidationError("Longitude must be between -180 and 180.")


class AlphanumericPasswordValidator:
    def validate(self, password, user=None):
        if not any(char.isalpha() for char in password) or not any(
            char.isdigit() for char in password
        ):
            raise ValidationError(
                "Password must contain at least one letter and one number."
            )

    def get_help_text(self):
        return "Your password must contain at least one letter and one number."

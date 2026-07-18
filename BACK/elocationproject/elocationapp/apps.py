from django.apps import AppConfig


class ElocationappConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "elocationapp"
    verbose_name = "E-Location Scrap Metals"

    def ready(self):
        import elocationapp.signals  # noqa: F401

import re

with open('/home/tukuf-jr/E-LOCATION/BACK/elocationproject/elocationapp/admin.py', 'r') as f:
    content = f.read()

# Remove old imports
content = content.replace('from django.contrib.auth.admin import UserAdmin as BaseUserAdmin', '')
content = content.replace('from django.contrib.auth.models import User', '')

# Replace __username with __email
content = content.replace('user__username', 'user__email')
content = content.replace('seller__username', 'seller__email')
content = content.replace('buyer__username', 'buyer__email')
content = content.replace('admin__username', 'admin__email')

# Replace inline and unregister logic
new_bottom = """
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

from .models import User
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
@admin.register(User)
class CustomUserAdmin(admin.ModelAdmin):
    list_display = ("email", "full_name", "role", "is_staff", "is_active")
    list_filter = ("role", "is_staff", "is_active")
    search_fields = ("email", "full_name")

admin.site.site_header = "E-Location Scrap Metals Administration"
admin.site.site_title = "E-Location Admin"
admin.site.index_title = "Welcome to E-Location Scrap Metals Admin"
"""

content = re.sub(r'@admin\.register\(Profile\).*?admin\.site\.index_title = "Welcome to E-Location Scrap Metals Admin"\n', new_bottom, content, flags=re.DOTALL)
# One more fix because I removed user_type from models.py Profile, I need to remove it from admin
content = content.replace('"user_type",', '')

with open('/home/tukuf-jr/E-LOCATION/BACK/elocationproject/elocationapp/admin.py', 'w') as f:
    f.write(content)

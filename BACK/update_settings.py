import re

with open('/home/tukuf-jr/E-LOCATION/BACK/elocationproject/elocationproject/settings.py', 'r') as f:
    content = f.read()

# Add AUTH_USER_MODEL
if 'AUTH_USER_MODEL' not in content:
    content += "\nAUTH_USER_MODEL = 'elocationapp.User'\n"

# Add corsheaders to INSTALLED_APPS
if '"corsheaders"' not in content and "'corsheaders'" not in content:
    content = content.replace(
        '    "elocationapp",',
        '    "corsheaders",\n    "rest_framework_simplejwt",\n    "elocationapp",'
    )

# Add corsheaders to MIDDLEWARE
if 'CorsMiddleware' not in content:
    content = content.replace(
        '    "django.middleware.security.SecurityMiddleware",',
        '    "django.middleware.security.SecurityMiddleware",\n    "corsheaders.middleware.CorsMiddleware",'
    )
    content += "\nCORS_ALLOW_ALL_ORIGINS = True\n"

# Update REST_FRAMEWORK
rest_framework_new = """REST_FRAMEWORK = {
    "DEFAULT_AUTHENTICATION_CLASSES": [
        "rest_framework_simplejwt.authentication.JWTAuthentication",
        "rest_framework.authentication.SessionAuthentication",
    ],
    "DEFAULT_PERMISSION_CLASSES": [
        "rest_framework.permissions.IsAuthenticated",
    ],
    "DEFAULT_FILTER_BACKENDS": [
        "django_filters.rest_framework.DjangoFilterBackend",
        "rest_framework.filters.SearchFilter",
        "rest_framework.filters.OrderingFilter",
    ],
    "DEFAULT_PAGINATION_CLASS": "rest_framework.pagination.PageNumberPagination",
    "PAGE_SIZE": 20,
}

from datetime import timedelta
SIMPLE_JWT = {
    'ACCESS_TOKEN_LIFETIME': timedelta(days=1),
    'REFRESH_TOKEN_LIFETIME': timedelta(days=7),
    'ROTATE_REFRESH_TOKENS': False,
    'BLACKLIST_AFTER_ROTATION': True,
    'AUTH_HEADER_TYPES': ('Bearer',),
}
"""

content = re.sub(r'REST_FRAMEWORK = \{.*?"PAGE_SIZE": 20,\n\}', rest_framework_new, content, flags=re.DOTALL)

with open('/home/tukuf-jr/E-LOCATION/BACK/elocationproject/elocationproject/settings.py', 'w') as f:
    f.write(content)

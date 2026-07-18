import re

with open('/home/tukuf-jr/E-LOCATION/BACK/elocationproject/elocationproject/settings.py', 'r') as f:
    content = f.read()

if '"rest_framework_simplejwt.token_blacklist"' not in content:
    content = content.replace(
        '    "rest_framework_simplejwt",',
        '    "rest_framework_simplejwt",\n    "rest_framework_simplejwt.token_blacklist",'
    )

with open('/home/tukuf-jr/E-LOCATION/BACK/elocationproject/elocationproject/settings.py', 'w') as f:
    f.write(content)

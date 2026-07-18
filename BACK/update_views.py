import re

with open('/home/tukuf-jr/E-LOCATION/BACK/elocationproject/elocationapp/views.py', 'r') as f:
    content = f.read()

content = content.replace('from django.contrib.auth.models import User\n', '')
content = content.replace('user_type",', '')
content = content.replace('user__username', 'user__email')
content = content.replace('seller__username', 'seller__email')
content = content.replace('buyer__username', 'buyer__email')

with open('/home/tukuf-jr/E-LOCATION/BACK/elocationproject/elocationapp/views.py', 'w') as f:
    f.write(content)

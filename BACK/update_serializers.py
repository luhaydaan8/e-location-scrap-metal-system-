import re

with open('/home/tukuf-jr/E-LOCATION/BACK/elocationproject/elocationapp/serializers.py', 'r') as f:
    content = f.read()

content = content.replace('from django.contrib.auth.models import User\n', '')
content = content.replace('    ScrapItem,\n)', '    ScrapItem,\n    User,\n)')

user_serializer_new = """class UserSerializer(serializers.ModelSerializer):
    \"\"\"Serializer for the Django User model (read-only reference).\"\"\"

    class Meta:
        model = User
        fields = ["id", "email", "full_name", "role", "phone_number", "profile_picture"]
        read_only_fields = fields"""
content = re.sub(r'class UserSerializer.*?read_only_fields = fields', user_serializer_new, content, flags=re.DOTALL)

# Remove user_type from Profile fields
content = content.replace('            "user_type",\n', '')

# Remove phone and profile_picture from Profile fields
content = content.replace('            "phone",\n', '')
content = content.replace('            "profile_picture",\n', '')

with open('/home/tukuf-jr/E-LOCATION/BACK/elocationproject/elocationapp/serializers.py', 'w') as f:
    f.write(content)

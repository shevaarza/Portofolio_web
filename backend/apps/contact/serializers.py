from rest_framework import serializers


class ContactSerializer(serializers.Serializer):
    name = serializers.CharField(max_length=100)
    email = serializers.EmailField(max_length=254)
    subject = serializers.CharField(max_length=150)
    message = serializers.CharField(min_length=10, max_length=2000)
    # Honeypot: real users never see or fill this field.
    website = serializers.CharField(required=False, allow_blank=True, max_length=200)

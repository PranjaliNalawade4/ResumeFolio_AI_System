from rest_framework import serializers

class ResumeUploadSerializer(serializers.Serializer):
    role = serializers.CharField()
    resume = serializers.FileField()
from django.contrib.auth.models import User
from rest_framework import serializers
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

from .models import StaffProfile


class StaffProfileSerializer(serializers.ModelSerializer):
    full_name = serializers.SerializerMethodField()

    class Meta:
        model = StaffProfile
        fields = ["role", "department", "employee_code", "full_name"]

    def get_full_name(self, obj):
        return obj.user.get_full_name() or obj.user.username


class StaffUserSerializer(serializers.ModelSerializer):
    profile = StaffProfileSerializer(source="staff_profile", read_only=True)

    class Meta:
        model = User
        fields = ["id", "username", "first_name", "last_name", "email", "profile"]


class LoginSerializer(TokenObtainPairSerializer):
    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        profile = getattr(user, "staff_profile", None)
        token["role"] = profile.role if profile else "admin"
        token["department"] = profile.department if profile else ""
        return token

    def validate(self, attrs):
        data = super().validate(attrs)
        data["user"] = StaffUserSerializer(self.user).data
        return data

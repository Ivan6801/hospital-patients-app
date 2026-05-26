from django.db import OperationalError, ProgrammingError
from rest_framework import permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.views import TokenObtainPairView

from .serializers import LoginSerializer, StaffUserSerializer


class LoginView(TokenObtainPairView):
    serializer_class = LoginSerializer
    permission_classes = [permissions.AllowAny]

    def post(self, request, *args, **kwargs):
        try:
            return super().post(request, *args, **kwargs)
        except (OperationalError, ProgrammingError):
            return Response(
                {
                    "detail": "La base de datos no está inicializada. Ejecuta las migraciones antes de iniciar sesión."
                },
                status=status.HTTP_503_SERVICE_UNAVAILABLE,
            )


class LogoutView(APIView):
    def post(self, request):
        return Response(
            {"detail": "Descarta el token del cliente para cerrar sesión."},
            status=status.HTTP_200_OK,
        )


class MeView(APIView):
    def get(self, request):
        return Response(StaffUserSerializer(request.user).data)

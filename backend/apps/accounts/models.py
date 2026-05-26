from django.contrib.auth.models import User
from django.db import models


class StaffProfile(models.Model):
    class Role(models.TextChoices):
        ADMIN = "admin", "Administración"
        DOCTOR = "doctor", "Médico"
        NURSE = "nurse", "Enfermería"
        RECEPTION = "reception", "Recepción"

    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name="staff_profile")
    role = models.CharField(max_length=20, choices=Role.choices, default=Role.ADMIN)
    department = models.CharField(max_length=120, blank=True)
    employee_code = models.CharField(max_length=40, unique=True)

    def __str__(self) -> str:
        return f"{self.user.username} - {self.role}"


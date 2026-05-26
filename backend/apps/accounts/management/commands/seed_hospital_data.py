from datetime import timedelta

from django.contrib.auth.models import User
from django.core.management.base import BaseCommand
from django.utils import timezone

from apps.accounts.models import StaffProfile
from apps.patients.models import Appointment, ClinicalNote, Doctor, Patient


class Command(BaseCommand):
    help = "Crea datos demo para hospital, staff y pacientes."

    def handle(self, *args, **options):
        admin_user, created = User.objects.get_or_create(
            username="adminhospital",
            defaults={
                "first_name": "Admin",
                "last_name": "Hospital",
                "email": "admin@hospital.local",
                "is_staff": True,
                "is_superuser": True,
            },
        )
        if created:
            admin_user.set_password("Admin12345!")
            admin_user.save()

        StaffProfile.objects.update_or_create(
            user=admin_user,
            defaults={
                "role": StaffProfile.Role.ADMIN,
                "department": "Dirección",
                "employee_code": "EMP-ADMIN-001",
            },
        )

        doctor_1, _ = Doctor.objects.get_or_create(
            license_number="MED-001",
            defaults={"first_name": "Elena", "last_name": "Ruiz", "specialty": "Cirugía"},
        )
        doctor_2, _ = Doctor.objects.get_or_create(
            license_number="MED-002",
            defaults={"first_name": "Carlos", "last_name": "Ibarra", "specialty": "Medicina interna"},
        )

        patient_1, _ = Patient.objects.get_or_create(
            medical_record_number="HSP-2026-001",
            defaults={
                "first_name": "Mariana",
                "last_name": "López",
                "birth_date": "1989-07-10",
                "gender": Patient.Gender.FEMALE,
                "phone": "6641234567",
                "blood_type": "O+",
                "allergies": "Penicilina",
                "diagnosis": "Monitoreo postoperatorio",
                "status": Patient.Status.STABLE,
                "attending_doctor": doctor_1,
                "room_number": "302-B",
                "emergency_contact_name": "Ana López",
                "emergency_contact_phone": "6640001111",
            },
        )
        patient_2, _ = Patient.objects.get_or_create(
            medical_record_number="HSP-2026-002",
            defaults={
                "first_name": "Jorge",
                "last_name": "Mendoza",
                "birth_date": "1978-02-15",
                "gender": Patient.Gender.MALE,
                "phone": "6647654321",
                "blood_type": "A-",
                "diagnosis": "Observación por dolor torácico",
                "status": Patient.Status.OBSERVATION,
                "attending_doctor": doctor_2,
                "room_number": "115-A",
                "emergency_contact_name": "Rosa Mendoza",
                "emergency_contact_phone": "6642223333",
            },
        )

        Appointment.objects.get_or_create(
            patient=patient_1,
            doctor=doctor_1,
            scheduled_for=timezone.now() + timedelta(days=1),
            defaults={"reason": "Revisión general", "notes": "Control de signos vitales."},
        )
        Appointment.objects.get_or_create(
            patient=patient_2,
            doctor=doctor_2,
            scheduled_for=timezone.now() + timedelta(hours=6),
            defaults={"reason": "Evaluación cardiológica", "notes": "Solicitar laboratorio."},
        )
        ClinicalNote.objects.get_or_create(
            patient=patient_1,
            author=admin_user,
            note="Paciente estable, responde bien al tratamiento.",
        )

        self.stdout.write(self.style.SUCCESS("Datos demo creados. Usuario: adminhospital / Admin12345!"))

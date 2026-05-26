from django.conf import settings
from django.db import migrations, models
import django.db.models.deletion


class Migration(migrations.Migration):
    initial = True

    dependencies = [
        migrations.swappable_dependency(settings.AUTH_USER_MODEL),
    ]

    operations = [
        migrations.CreateModel(
            name="Doctor",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("created_at", models.DateTimeField(auto_now_add=True)),
                ("updated_at", models.DateTimeField(auto_now=True)),
                ("first_name", models.CharField(max_length=100)),
                ("last_name", models.CharField(max_length=100)),
                ("specialty", models.CharField(max_length=120)),
                ("license_number", models.CharField(max_length=50, unique=True)),
            ],
            options={"ordering": ["last_name", "first_name"]},
        ),
        migrations.CreateModel(
            name="Patient",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("created_at", models.DateTimeField(auto_now_add=True)),
                ("updated_at", models.DateTimeField(auto_now=True)),
                ("medical_record_number", models.CharField(max_length=40, unique=True)),
                ("first_name", models.CharField(max_length=100)),
                ("last_name", models.CharField(max_length=100)),
                ("birth_date", models.DateField()),
                ("gender", models.CharField(choices=[("female", "Femenino"), ("male", "Masculino"), ("other", "Otro")], max_length=20)),
                ("phone", models.CharField(blank=True, max_length=30)),
                ("email", models.EmailField(blank=True, max_length=254)),
                ("address", models.TextField(blank=True)),
                ("blood_type", models.CharField(blank=True, max_length=5)),
                ("allergies", models.TextField(blank=True)),
                ("diagnosis", models.TextField(blank=True)),
                ("status", models.CharField(choices=[("stable", "Estable"), ("observation", "Observación"), ("critical", "Crítico"), ("discharged", "Alta")], default="stable", max_length=20)),
                ("room_number", models.CharField(blank=True, max_length=20)),
                ("emergency_contact_name", models.CharField(blank=True, max_length=140)),
                ("emergency_contact_phone", models.CharField(blank=True, max_length=30)),
                (
                    "attending_doctor",
                    models.ForeignKey(blank=True, null=True, on_delete=django.db.models.deletion.SET_NULL, related_name="patients", to="patients.doctor"),
                ),
            ],
            options={"ordering": ["last_name", "first_name"]},
        ),
        migrations.CreateModel(
            name="ClinicalNote",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("created_at", models.DateTimeField(auto_now_add=True)),
                ("updated_at", models.DateTimeField(auto_now=True)),
                ("note", models.TextField()),
                (
                    "author",
                    models.ForeignKey(null=True, on_delete=django.db.models.deletion.SET_NULL, to=settings.AUTH_USER_MODEL),
                ),
                (
                    "patient",
                    models.ForeignKey(on_delete=django.db.models.deletion.CASCADE, related_name="clinical_notes", to="patients.patient"),
                ),
            ],
            options={"ordering": ["-created_at"]},
        ),
        migrations.CreateModel(
            name="Appointment",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("created_at", models.DateTimeField(auto_now_add=True)),
                ("updated_at", models.DateTimeField(auto_now=True)),
                ("scheduled_for", models.DateTimeField()),
                ("reason", models.CharField(max_length=255)),
                ("notes", models.TextField(blank=True)),
                ("status", models.CharField(choices=[("scheduled", "Programada"), ("in_progress", "En curso"), ("completed", "Completada"), ("cancelled", "Cancelada")], default="scheduled", max_length=20)),
                (
                    "doctor",
                    models.ForeignKey(on_delete=django.db.models.deletion.CASCADE, related_name="appointments", to="patients.doctor"),
                ),
                (
                    "patient",
                    models.ForeignKey(on_delete=django.db.models.deletion.CASCADE, related_name="appointments", to="patients.patient"),
                ),
            ],
            options={"ordering": ["scheduled_for"]},
        ),
    ]

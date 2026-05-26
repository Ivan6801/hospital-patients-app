from django.contrib import admin

from .models import Appointment, ClinicalNote, Doctor, Patient


@admin.register(Doctor)
class DoctorAdmin(admin.ModelAdmin):
    list_display = ("first_name", "last_name", "specialty", "license_number")
    search_fields = ("first_name", "last_name", "license_number", "specialty")


class AppointmentInline(admin.TabularInline):
    model = Appointment
    extra = 0


class ClinicalNoteInline(admin.TabularInline):
    model = ClinicalNote
    extra = 0


@admin.register(Patient)
class PatientAdmin(admin.ModelAdmin):
    list_display = ("medical_record_number", "first_name", "last_name", "status", "room_number")
    list_filter = ("status", "gender", "attending_doctor")
    search_fields = ("medical_record_number", "first_name", "last_name")
    inlines = [AppointmentInline, ClinicalNoteInline]


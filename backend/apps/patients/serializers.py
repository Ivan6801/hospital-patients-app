from rest_framework import serializers

from .models import Appointment, ClinicalNote, Doctor, Patient


class DoctorSerializer(serializers.ModelSerializer):
    full_name = serializers.SerializerMethodField()

    class Meta:
        model = Doctor
        fields = ["id", "first_name", "last_name", "full_name", "specialty", "license_number"]

    def get_full_name(self, obj):
        return f"{obj.first_name} {obj.last_name}"


class AppointmentSerializer(serializers.ModelSerializer):
    doctor_name = serializers.SerializerMethodField()

    class Meta:
        model = Appointment
        fields = [
            "id",
            "patient",
            "doctor",
            "doctor_name",
            "scheduled_for",
            "reason",
            "notes",
            "status",
            "created_at",
            "updated_at",
        ]

    def get_doctor_name(self, obj):
        return str(obj.doctor)


class ClinicalNoteSerializer(serializers.ModelSerializer):
    author_name = serializers.SerializerMethodField()

    class Meta:
        model = ClinicalNote
        fields = ["id", "patient", "author", "author_name", "note", "created_at"]
        read_only_fields = ["author"]

    def get_author_name(self, obj):
        if not obj.author:
            return ""
        return obj.author.get_full_name() or obj.author.username


class PatientListSerializer(serializers.ModelSerializer):
    attending_doctor_name = serializers.SerializerMethodField()

    class Meta:
        model = Patient
        fields = [
            "id",
            "medical_record_number",
            "first_name",
            "last_name",
            "status",
            "room_number",
            "attending_doctor",
            "attending_doctor_name",
        ]

    def get_attending_doctor_name(self, obj):
        if not obj.attending_doctor:
            return ""
        return str(obj.attending_doctor)


class PatientDetailSerializer(serializers.ModelSerializer):
    attending_doctor = DoctorSerializer(read_only=True)
    appointments = AppointmentSerializer(many=True, read_only=True)
    clinical_notes = ClinicalNoteSerializer(many=True, read_only=True)

    class Meta:
        model = Patient
        fields = [
            "id",
            "medical_record_number",
            "first_name",
            "last_name",
            "birth_date",
            "gender",
            "phone",
            "email",
            "address",
            "blood_type",
            "allergies",
            "diagnosis",
            "status",
            "attending_doctor",
            "room_number",
            "emergency_contact_name",
            "emergency_contact_phone",
            "appointments",
            "clinical_notes",
            "created_at",
            "updated_at",
        ]


class PatientWriteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Patient
        fields = "__all__"

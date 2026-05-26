from rest_framework import permissions, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from .models import Appointment, ClinicalNote, Doctor, Patient
from .serializers import (
    AppointmentSerializer,
    ClinicalNoteSerializer,
    DoctorSerializer,
    PatientDetailSerializer,
    PatientListSerializer,
    PatientWriteSerializer,
)


class DoctorViewSet(viewsets.ModelViewSet):
    queryset = Doctor.objects.all()
    serializer_class = DoctorSerializer
    permission_classes = [permissions.IsAuthenticated]


class PatientViewSet(viewsets.ModelViewSet):
    queryset = Patient.objects.select_related("attending_doctor").prefetch_related(
        "appointments",
        "clinical_notes",
    )
    permission_classes = [permissions.IsAuthenticated]

    def get_serializer_class(self):
        if self.action == "list":
            return PatientListSerializer
        if self.action == "retrieve":
            return PatientDetailSerializer
        return PatientWriteSerializer

    @action(detail=True, methods=["get"])
    def timeline(self, request, pk=None):
        patient = self.get_object()
        appointments = AppointmentSerializer(patient.appointments.all(), many=True).data
        notes = ClinicalNoteSerializer(patient.clinical_notes.all(), many=True).data
        return Response({"appointments": appointments, "clinical_notes": notes})


class AppointmentViewSet(viewsets.ModelViewSet):
    queryset = Appointment.objects.select_related("patient", "doctor")
    serializer_class = AppointmentSerializer
    permission_classes = [permissions.IsAuthenticated]


class ClinicalNoteViewSet(viewsets.ModelViewSet):
    queryset = ClinicalNote.objects.select_related("patient", "author")
    serializer_class = ClinicalNoteSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(author=self.request.user)


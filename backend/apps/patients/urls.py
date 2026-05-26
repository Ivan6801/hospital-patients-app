from rest_framework.routers import DefaultRouter

from .views import AppointmentViewSet, ClinicalNoteViewSet, DoctorViewSet, PatientViewSet

router = DefaultRouter()
router.register("patients", PatientViewSet, basename="patients")
router.register("doctors", DoctorViewSet, basename="doctors")
router.register("appointments", AppointmentViewSet, basename="appointments")
router.register("clinical-notes", ClinicalNoteViewSet, basename="clinical-notes")

urlpatterns = router.urls


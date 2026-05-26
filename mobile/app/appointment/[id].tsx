import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import { apiRequest, deleteRequest, putRequest } from "../../src/api/client";
import {
  InputField,
  OptionList,
  PageHeader,
  PrimaryButton,
  Screen,
  SecondaryButton,
  SectionCard,
  SegmentedSelector,
  TextAreaField,
} from "../../src/components/ui";
import { useAuth } from "../../src/context/AuthContext";
import { colors } from "../../src/theme/colors";
import type { Appointment, AppointmentWritePayload, Doctor, PatientListItem } from "../../src/types/patient";
import { apiDateTimeToInput, formatDateTime, isoInputToApiDateTime } from "../../src/utils/format";

export default function AppointmentDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { isAuthenticated, isReady } = useAuth();
  const [patients, setPatients] = useState<PatientListItem[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [form, setForm] = useState<AppointmentWritePayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isReady && !isAuthenticated) {
      router.replace("/login");
      return;
    }

    async function loadData() {
      if (!id) {
        setError("Cita no encontrada.");
        setLoading(false);
        return;
      }

      try {
        const [appointment, patientData, doctorData] = await Promise.all([
          apiRequest<Appointment>(`/appointments/${id}/`),
          apiRequest<PatientListItem[]>("/patients/"),
          apiRequest<Doctor[]>("/doctors/"),
        ]);

        setPatients(patientData);
        setDoctors(doctorData);
        setForm({
          patient: appointment.patient,
          doctor: appointment.doctor,
          scheduled_for: apiDateTimeToInput(appointment.scheduled_for),
          reason: appointment.reason,
          notes: appointment.notes,
          status: appointment.status,
        });
      } catch {
        setError("No fue posible cargar la cita.");
      } finally {
        setLoading(false);
      }
    }

    if (isAuthenticated) {
      loadData();
    }
  }, [id, isAuthenticated, isReady, router]);

  const currentPatient = useMemo(
    () => patients.find((patient) => patient.id === form?.patient),
    [form?.patient, patients],
  );

  if (isReady && !isAuthenticated) {
    return null;
  }

  function updateField<K extends keyof AppointmentWritePayload>(key: K, value: AppointmentWritePayload[K]) {
    setForm((current) => (current ? { ...current, [key]: value } : current));
  }

  async function handleSave() {
    if (!form || !id) {
      return;
    }

    setSaving(true);
    setError("");

    try {
      await putRequest(`/appointments/${id}/`, {
        ...form,
        scheduled_for: isoInputToApiDateTime(form.scheduled_for),
      });
      router.replace("/appointments" as never);
    } catch {
      setError("No fue posible actualizar la cita.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!id) {
      return;
    }

    setDeleting(true);
    setError("");

    try {
      await deleteRequest(`/appointments/${id}/`);
      router.replace("/appointments" as never);
    } catch {
      setError("No fue posible eliminar la cita.");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <Screen>
      <PageHeader
        eyebrow="Agenda"
        title="Editar cita"
        subtitle={currentPatient ? `Atención para ${currentPatient.first_name} ${currentPatient.last_name}` : "Ajusta la cita o elimínala si ya no aplica."}
        rightSlot={<SecondaryButton label="Volver" href="/appointments" />}
      />

      {loading ? <Text style={styles.feedback}>Cargando cita...</Text> : null}
      {error ? <Text style={styles.error}>{error}</Text> : null}

      {form ? (
        <>
          <SectionCard title="Participantes">
            <OptionList
              label="Paciente"
              value={form.patient}
              onChange={(value) => updateField("patient", Number(value || 0))}
              options={patients.map((patient) => ({
                label: `${patient.first_name} ${patient.last_name}`,
                value: patient.id,
                description: `Expediente ${patient.medical_record_number}`,
              }))}
            />
            <OptionList
              label="Doctor"
              value={form.doctor}
              onChange={(value) => updateField("doctor", Number(value || 0))}
              options={doctors.map((doctor) => ({
                label: doctor.full_name,
                value: doctor.id,
                description: doctor.specialty,
              }))}
            />
          </SectionCard>

          <SectionCard title="Configuración">
            <InputField
              label="Fecha y hora"
              value={form.scheduled_for}
              onChangeText={(value) => updateField("scheduled_for", value)}
            />
            <InputField label="Motivo" value={form.reason} onChangeText={(value) => updateField("reason", value)} />
            <SegmentedSelector
              label="Estado"
              value={form.status}
              onChange={(value) => updateField("status", value)}
              options={[
                { label: "Programada", value: "scheduled" },
                { label: "En curso", value: "in_progress" },
                { label: "Completada", value: "completed" },
                { label: "Cancelada", value: "cancelled" },
              ]}
            />
            <TextAreaField label="Notas" value={form.notes} onChangeText={(value) => updateField("notes", value)} />
          </SectionCard>

          <SectionCard title="Vista rápida">
            <Text style={styles.summaryText}>Programada para {formatDateTime(isoInputToApiDateTime(form.scheduled_for))}</Text>
            <Text style={styles.summaryMuted}>
              Paciente: {currentPatient ? `${currentPatient.first_name} ${currentPatient.last_name}` : `#${form.patient}`}
            </Text>
          </SectionCard>

          <View style={styles.actions}>
            <PrimaryButton label={saving ? "Guardando..." : "Guardar cambios"} onPress={handleSave} disabled={saving} />
            <SecondaryButton label={deleting ? "Eliminando..." : "Eliminar cita"} onPress={handleDelete} />
          </View>
        </>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  feedback: {
    color: colors.text,
    fontSize: 15,
  },
  error: {
    color: colors.danger,
    fontSize: 15,
  },
  summaryText: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "700",
  },
  summaryMuted: {
    color: colors.muted,
    fontSize: 14,
  },
  actions: {
    gap: 10,
  },
});

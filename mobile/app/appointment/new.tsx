import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { Text } from "react-native";

import { apiRequest, postRequest } from "../../src/api/client";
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
import { isoInputToApiDateTime } from "../../src/utils/format";

export default function NewAppointmentScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ patientId?: string }>();
  const { isAuthenticated, isReady } = useAuth();
  const [patients, setPatients] = useState<PatientListItem[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState<AppointmentWritePayload>({
    patient: Number(params.patientId) || 0,
    doctor: 0,
    scheduled_for: "2026-05-26T09:00",
    reason: "",
    notes: "",
    status: "scheduled",
  });

  useEffect(() => {
    if (isReady && !isAuthenticated) {
      router.replace("/login");
      return;
    }

    async function loadOptions() {
      try {
        const [patientData, doctorData] = await Promise.all([
          apiRequest<PatientListItem[]>("/patients/"),
          apiRequest<Doctor[]>("/doctors/"),
        ]);
        setPatients(patientData);
        setDoctors(doctorData);
        if ((!Number(params.patientId) || Number(params.patientId) <= 0) && patientData[0]) {
          setForm((current) => ({ ...current, patient: patientData[0].id }));
        }
        if (doctorData[0]) {
          setForm((current) => ({ ...current, doctor: current.doctor || doctorData[0].id }));
        }
      } catch {
        setError("No fue posible cargar pacientes y doctores.");
      }
    }

    if (isAuthenticated) {
      loadOptions();
    }
  }, [isAuthenticated, isReady, params.patientId, router]);

  const selectedPatient = useMemo(
    () => patients.find((patient) => patient.id === form.patient),
    [form.patient, patients],
  );

  if (isReady && !isAuthenticated) {
    return null;
  }

  function updateField<K extends keyof AppointmentWritePayload>(key: K, value: AppointmentWritePayload[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function handleSubmit() {
    setLoading(true);
    setError("");

    try {
      const appointment = await postRequest<Appointment>("/appointments/", {
        ...form,
        scheduled_for: isoInputToApiDateTime(form.scheduled_for),
      });
      router.replace({ pathname: "/appointment/[id]", params: { id: String(appointment.id) } } as never);
    } catch {
      setError("No fue posible crear la cita. Verifica selección de paciente, doctor y fecha.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Screen>
      <PageHeader
        eyebrow="Agenda"
        title="Nueva cita"
        subtitle="Registra una cita y deja trazabilidad para seguimiento clínico."
        rightSlot={<SecondaryButton label="Ver agenda" href="/appointments" />}
      />

      <SectionCard title="Paciente y doctor">
        <OptionList
          label="Paciente"
          value={form.patient || null}
          onChange={(value) => updateField("patient", Number(value || 0))}
          options={patients.map((patient) => ({
            label: `${patient.first_name} ${patient.last_name}`,
            value: patient.id,
            description: `Expediente ${patient.medical_record_number}`,
          }))}
        />
        <OptionList
          label="Doctor"
          value={form.doctor || null}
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
          placeholder="2026-05-26T09:00"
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

      {selectedPatient ? (
        <SectionCard title="Resumen">
          <Text style={{ color: colors.text, fontWeight: "700" }}>
            {selectedPatient.first_name} {selectedPatient.last_name}
          </Text>
          <Text style={{ color: colors.muted }}>Habitación {selectedPatient.room_number || "Sin asignar"}</Text>
        </SectionCard>
      ) : null}

      {error ? <Text style={{ color: colors.danger }}>{error}</Text> : null}
      <PrimaryButton label={loading ? "Guardando..." : "Guardar cita"} onPress={handleSubmit} disabled={loading} />
    </Screen>
  );
}

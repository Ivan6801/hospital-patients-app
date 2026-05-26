import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Text } from "react-native";

import { apiRequest, postRequest } from "../src/api/client";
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
} from "../src/components/ui";
import { useAuth } from "../src/context/AuthContext";
import { colors } from "../src/theme/colors";
import type { Doctor, PatientDetail, PatientWritePayload } from "../src/types/patient";

const initialPatient: PatientWritePayload = {
  medical_record_number: "",
  first_name: "",
  last_name: "",
  birth_date: "1990-01-01",
  gender: "female",
  phone: "",
  email: "",
  address: "",
  blood_type: "",
  allergies: "",
  diagnosis: "",
  status: "stable",
  attending_doctor: null,
  room_number: "",
  emergency_contact_name: "",
  emergency_contact_phone: "",
};

export default function NewPatientScreen() {
  const router = useRouter();
  const { isAuthenticated, isReady } = useAuth();
  const [form, setForm] = useState<PatientWritePayload>(initialPatient);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (isReady && !isAuthenticated) {
      router.replace("/login");
      return;
    }

    async function loadDoctors() {
      try {
        const data = await apiRequest<Doctor[]>("/doctors/");
        setDoctors(data);
      } catch {
        setError("No fue posible cargar médicos. Puedes crear el expediente sin asignación.");
      }
    }

    if (isAuthenticated) {
      loadDoctors();
    }
  }, [isAuthenticated, isReady, router]);

  if (isReady && !isAuthenticated) {
    return null;
  }

  function updateField<K extends keyof PatientWritePayload>(key: K, value: PatientWritePayload[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function handleSubmit() {
    setLoading(true);
    setError("");
    setFeedback("");

    try {
      const patient = await postRequest<PatientDetail>("/patients/", form);
      setFeedback("Paciente creado correctamente.");
      router.replace(`/patient/${patient.id}`);
    } catch {
      setError("No fue posible guardar el paciente. Revisa los campos obligatorios y el backend.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Screen>
      <PageHeader
        eyebrow="Admisión"
        title="Nuevo paciente"
        subtitle="Captura el expediente base y deja listo el paciente para su seguimiento clínico."
        rightSlot={<SecondaryButton label="Volver" href="/patients" />}
      />

      <SectionCard title="Datos obligatorios">
        <InputField
          label="Expediente"
          placeholder="HSP-2026-105"
          value={form.medical_record_number}
          onChangeText={(value) => updateField("medical_record_number", value)}
        />
        <InputField label="Nombre" value={form.first_name} onChangeText={(value) => updateField("first_name", value)} />
        <InputField label="Apellido" value={form.last_name} onChangeText={(value) => updateField("last_name", value)} />
        <InputField
          label="Fecha de nacimiento"
          placeholder="1990-01-31"
          value={form.birth_date}
          onChangeText={(value) => updateField("birth_date", value)}
        />
        <SegmentedSelector
          label="Género"
          value={form.gender}
          onChange={(value) => updateField("gender", value)}
          options={[
            { label: "Femenino", value: "female" },
            { label: "Masculino", value: "male" },
            { label: "Otro", value: "other" },
          ]}
        />
      </SectionCard>

      <SectionCard title="Seguimiento clínico">
        <SegmentedSelector
          label="Estado"
          value={form.status}
          onChange={(value) => updateField("status", value)}
          options={[
            { label: "Estable", value: "stable" },
            { label: "Observación", value: "observation" },
            { label: "Crítico", value: "critical" },
            { label: "Alta", value: "discharged" },
          ]}
        />
        <InputField
          label="Habitación"
          placeholder="302-B"
          value={form.room_number}
          onChangeText={(value) => updateField("room_number", value)}
        />
        <TextAreaField
          label="Diagnóstico"
          placeholder="Resumen clínico inicial"
          value={form.diagnosis}
          onChangeText={(value) => updateField("diagnosis", value)}
        />
        <TextAreaField
          label="Alergias"
          placeholder="Penicilina, látex..."
          value={form.allergies}
          onChangeText={(value) => updateField("allergies", value)}
        />
        <OptionList
          label="Médico tratante"
          helper="Puedes dejarlo vacío y asignarlo después."
          value={form.attending_doctor}
          onChange={(value) => updateField("attending_doctor", value)}
          options={doctors.map((doctor) => ({
            label: doctor.full_name,
            value: doctor.id,
            description: doctor.specialty,
          }))}
        />
      </SectionCard>

      <SectionCard title="Contacto">
        <InputField label="Teléfono" value={form.phone} onChangeText={(value) => updateField("phone", value)} />
        <InputField label="Correo" value={form.email} onChangeText={(value) => updateField("email", value)} />
        <TextAreaField label="Dirección" value={form.address} onChangeText={(value) => updateField("address", value)} />
        <InputField
          label="Tipo de sangre"
          value={form.blood_type}
          onChangeText={(value) => updateField("blood_type", value)}
        />
        <InputField
          label="Contacto de emergencia"
          value={form.emergency_contact_name}
          onChangeText={(value) => updateField("emergency_contact_name", value)}
        />
        <InputField
          label="Teléfono de emergencia"
          value={form.emergency_contact_phone}
          onChangeText={(value) => updateField("emergency_contact_phone", value)}
        />
      </SectionCard>

      {feedback ? <Text style={{ color: colors.success }}>{feedback}</Text> : null}
      {error ? <Text style={{ color: colors.danger }}>{error}</Text> : null}

      <PrimaryButton label={loading ? "Guardando..." : "Guardar paciente"} onPress={handleSubmit} disabled={loading} />
    </Screen>
  );
}

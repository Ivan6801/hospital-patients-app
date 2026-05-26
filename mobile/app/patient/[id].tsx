import { Link, useLocalSearchParams, useRouter } from "expo-router";
import { useEffect } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { PageHeader, Screen, SecondaryButton, SectionCard, StatusPill } from "../../src/components/ui";
import { useAuth } from "../../src/context/AuthContext";
import { usePatientDetail } from "../../src/screens/usePatientDetail";
import { colors } from "../../src/theme/colors";
import { formatDateTime, statusLabel } from "../../src/utils/format";

export default function PatientDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { isAuthenticated, isReady } = useAuth();
  const { patient, loading, error } = usePatientDetail(id);

  useEffect(() => {
    if (isReady && !isAuthenticated) {
      router.replace("/login");
    }
  }, [isAuthenticated, isReady, router]);

  if (isReady && !isAuthenticated) {
    return null;
  }

  return (
    <Screen>
      <PageHeader
        eyebrow="Expediente"
        title={patient ? `${patient.first_name} ${patient.last_name}` : "Paciente"}
        subtitle="Resumen clínico, citas relacionadas y notas de seguimiento."
        rightSlot={<SecondaryButton label="Volver" href="/patients" />}
      />

      {loading ? <Text style={styles.feedback}>Cargando expediente...</Text> : null}
      {error ? <Text style={styles.error}>{error}</Text> : null}

      {patient ? (
        <>
          <SectionCard>
            <StatusPill label={statusLabel(patient.status)} />
            <Text style={styles.meta}>Expediente: {patient.medical_record_number}</Text>
            <Text style={styles.meta}>Habitación: {patient.room_number || "Sin asignar"}</Text>
            <Text style={styles.meta}>Diagnóstico: {patient.diagnosis || "Pendiente"}</Text>
            <View style={styles.actions}>
              <SecondaryButton label="Crear cita" href={`/appointment/new?patientId=${patient.id}` as never} />
              <SecondaryButton label="Ver agenda" href={`/appointments?patientId=${patient.id}` as never} />
            </View>
          </SectionCard>

          <SectionCard title="Citas">
            {patient.appointments.map((appointment) => (
              <Link
                key={appointment.id}
                href={{ pathname: "/appointment/[id]", params: { id: String(appointment.id) } } as never}
                asChild
              >
                <Pressable style={styles.itemCard}>
                  <View style={styles.row}>
                    <View style={styles.itemTextBlock}>
                      <Text style={styles.itemTitle}>{appointment.reason}</Text>
                      <Text style={styles.itemText}>{formatDateTime(appointment.scheduled_for)}</Text>
                      <Text style={styles.itemText}>{appointment.doctor_name || `Doctor #${appointment.doctor}`}</Text>
                    </View>
                    <StatusPill label={statusLabel(appointment.status)} />
                  </View>
                </Pressable>
              </Link>
            ))}
          </SectionCard>

          <SectionCard title="Notas clínicas">
            {patient.clinical_notes.map((note) => (
              <View key={note.id} style={styles.itemCard}>
                <Text style={styles.itemTitle}>{note.author_name || "Staff"}</Text>
                <Text style={styles.itemText}>{note.note}</Text>
                <Text style={styles.itemMeta}>{formatDateTime(note.created_at)}</Text>
              </View>
            ))}
          </SectionCard>
        </>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  feedback: {
    fontSize: 15,
    color: colors.text,
  },
  error: {
    fontSize: 15,
    color: colors.danger,
  },
  meta: {
    fontSize: 15,
    color: colors.muted,
  },
  actions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  itemCard: {
    backgroundColor: "#f8fbff",
    borderRadius: 18,
    padding: 16,
    gap: 6,
    borderWidth: 1,
    borderColor: colors.border,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
    alignItems: "flex-start",
  },
  itemTextBlock: {
    flex: 1,
    gap: 4,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.text,
  },
  itemText: {
    fontSize: 14,
    color: colors.muted,
  },
  itemMeta: {
    fontSize: 13,
    color: colors.secondary,
  },
});

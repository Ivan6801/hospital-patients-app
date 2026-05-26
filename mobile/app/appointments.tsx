import { Link, useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { apiRequest } from "../src/api/client";
import {
  DrawerToggleButton,
  EmptyState,
  FeedbackMessage,
  MetricCard,
  PageHeader,
  Screen,
  SecondaryButton,
  SectionCard,
  StatusPill,
} from "../src/components/ui";
import { useAuth } from "../src/context/AuthContext";
import { colors } from "../src/theme/colors";
import type { Appointment, PatientListItem } from "../src/types/patient";
import { formatDateTime, statusLabel } from "../src/utils/format";

export default function AppointmentsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ patientId?: string }>();
  const { isAuthenticated, isReady } = useAuth();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [patients, setPatients] = useState<PatientListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isReady && !isAuthenticated) {
      router.replace("/login");
      return;
    }

    async function loadData() {
      try {
        const [appointmentsData, patientsData] = await Promise.all([
          apiRequest<Appointment[]>("/appointments/"),
          apiRequest<PatientListItem[]>("/patients/"),
        ]);
        setAppointments(appointmentsData);
        setPatients(patientsData);
      } catch {
        setError("No fue posible cargar las citas.");
      } finally {
        setLoading(false);
      }
    }

    if (isAuthenticated) {
      loadData();
    }
  }, [isAuthenticated, isReady, router]);

  const items = useMemo(() => {
    const mapped = appointments.map((appointment) => {
      const patient = patients.find((item) => item.id === appointment.patient);
      return {
        ...appointment,
        patient_name: patient ? `${patient.first_name} ${patient.last_name}` : `Paciente #${appointment.patient}`,
      };
    });

    if (!params.patientId) {
      return mapped;
    }

    return mapped.filter((item) => String(item.patient) === String(params.patientId));
  }, [appointments, params.patientId, patients]);

  const metrics = useMemo(() => {
    const scheduled = items.filter((item) => item.status === "scheduled").length;
    const inProgress = items.filter((item) => item.status === "in_progress").length;
    const completed = items.filter((item) => item.status === "completed").length;

    return {
      total: items.length,
      scheduled,
      inProgress,
      completed,
    };
  }, [items]);

  if (isReady && !isAuthenticated) {
    return null;
  }

  return (
    <Screen>
      <PageHeader
        eyebrow="Agenda"
        title="Citas"
        subtitle="Vista operativa de agenda con estados claros, filtros por paciente y acceso directo a edición."
        leftSlot={<DrawerToggleButton />}
        rightSlot={
          <SecondaryButton
            label="Nueva cita"
            icon="add-outline"
            href={params.patientId ? (`/appointment/new?patientId=${params.patientId}` as never) : "/appointment/new"}
          />
        }
      />

      <SectionCard
        title="Control de agenda"
        subtitle="Usa el drawer para navegar y deja esta vista para priorizar seguimiento, ejecución y cierres."
        tone="contrast"
      >
        <View style={styles.filters}>
          <SecondaryButton label="Pacientes" href="/patients" icon="people-outline" />
          <SecondaryButton label="Todas" href="/appointments" icon="albums-outline" />
        </View>
        {params.patientId ? <Text style={styles.filterText}>Filtro activo por paciente #{params.patientId}</Text> : null}
      </SectionCard>

      <View style={styles.metricsRow}>
        <MetricCard label="Citas visibles" value={metrics.total} helper="Resultado del filtro actual" tone="teal" />
        <MetricCard label="Programadas" value={metrics.scheduled} helper="Pendientes de iniciar" />
      </View>

      <View style={styles.metricsRow}>
        <MetricCard label="En curso" value={metrics.inProgress} helper="Atención activa" tone="amber" />
        <MetricCard label="Completadas" value={metrics.completed} helper="Seguimiento concluido" tone="slate" />
      </View>

      <SectionCard title="Listado clínico" subtitle="Cada tarjeta resume motivo, paciente, médico y estado de la cita.">
        {loading ? <FeedbackMessage text="Cargando citas..." /> : null}
        {error ? <FeedbackMessage type="error" text={error} /> : null}
      </SectionCard>

      <View style={styles.list}>
        {!loading && items.length === 0 ? (
          <EmptyState
            title="Sin citas para mostrar"
            description="Prueba otro filtro o crea una nueva cita desde el acceso superior."
            icon="calendar-clear-outline"
          />
        ) : null}
        {items.map((appointment) => (
          <Link
            key={appointment.id}
            href={{ pathname: "/appointment/[id]", params: { id: String(appointment.id) } } as never}
            asChild
          >
            <Pressable style={styles.card}>
              <View style={styles.cardRibbon} />
              <View style={styles.row}>
                <View style={styles.titleBlock}>
                  <Text style={styles.title}>{appointment.reason}</Text>
                  <Text style={styles.meta}>{appointment.patient_name}</Text>
                </View>
                <StatusPill label={statusLabel(appointment.status)} />
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.meta}>Médico: {appointment.doctor_name || `#${appointment.doctor}`}</Text>
                <Text style={styles.meta}>Fecha: {formatDateTime(appointment.scheduled_for)}</Text>
              </View>
              <View style={styles.footerHint}>
                <Text style={styles.footerHintText}>Abrir edición</Text>
              </View>
            </Pressable>
          </Link>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  filters: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  metricsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  filterText: {
    color: colors.secondary,
    fontSize: 14,
    fontWeight: "700",
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 24,
    padding: 18,
    gap: 12,
    borderWidth: 1,
    borderColor: "rgba(148, 163, 184, 0.12)",
    overflow: "hidden",
  },
  cardRibbon: {
    position: "absolute",
    top: 0,
    left: 0,
    width: 64,
    height: 5,
    backgroundColor: colors.accent,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 10,
  },
  titleBlock: {
    flex: 1,
    gap: 4,
  },
  title: {
    color: colors.text,
    fontSize: 17,
    fontWeight: "800",
  },
  meta: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 20,
  },
  detailRow: {
    gap: 4,
  },
  list: {
    gap: 14,
  },
  footerHint: {
    alignSelf: "flex-start",
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: colors.surfaceAlt,
  },
  footerHintText: {
    color: colors.secondary,
    fontSize: 13,
    fontWeight: "800",
  },
});

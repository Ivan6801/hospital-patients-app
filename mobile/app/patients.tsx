import { useRouter } from "expo-router";
import { useEffect, useMemo } from "react";
import { StyleSheet, View } from "react-native";

import { PatientCard } from "../src/components/PatientCard";
import {
  DrawerToggleButton,
  EmptyState,
  FeedbackMessage,
  MetricCard,
  PageHeader,
  Screen,
  SecondaryButton,
  SectionCard,
} from "../src/components/ui";
import { useAuth } from "../src/context/AuthContext";
import { usePatients } from "../src/screens/usePatients";

export default function PatientsScreen() {
  const router = useRouter();
  const { isAuthenticated, isReady, user } = useAuth();
  const { patients, loading, error } = usePatients();

  const metrics = useMemo(() => {
    const critical = patients.filter((patient) => patient.status === "critical").length;
    const observation = patients.filter((patient) => patient.status === "observation").length;
    const roomsAssigned = patients.filter((patient) => patient.room_number).length;

    return {
      total: patients.length,
      critical,
      observation,
      roomsAssigned,
    };
  }, [patients]);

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
        eyebrow="Centro clínico"
        title="Pacientes activos"
        subtitle="Un tablero operacional para revisar censo, detectar prioridades y abrir expedientes desde el drawer."
        leftSlot={<DrawerToggleButton />}
        rightSlot={<SecondaryButton label="Nuevo expediente" href="/new-patient" icon="add-outline" />}
      />

      <SectionCard
        title={`Turno de ${user?.profile?.department || "hospitalización"}`}
        subtitle={`${user?.profile?.full_name || user?.username || "Staff"} mantiene el control del censo y los accesos rápidos del sistema.`}
        tone="contrast"
      >
        <View style={styles.actionRow}>
          <SecondaryButton label="Nueva cita" href="/appointment/new" icon="calendar-outline" />
          <SecondaryButton label="Agenda" href="/appointments" icon="time-outline" />
          <SecondaryButton label="Mi perfil" href="/profile" icon="person-outline" />
          <SecondaryButton label="Salir" href="/logout" icon="log-out-outline" />
        </View>
      </SectionCard>

      <View style={styles.metricsRow}>
        <MetricCard label="Pacientes" value={metrics.total} helper="Censo visible en este dispositivo" tone="teal" />
        <MetricCard label="Críticos" value={metrics.critical} helper="Casos que requieren prioridad" tone="amber" />
      </View>

      <View style={styles.metricsRow}>
        <MetricCard label="Observación" value={metrics.observation} helper="Seguimiento estrecho pendiente" />
        <MetricCard label="Habitaciones" value={metrics.roomsAssigned} helper="Pacientes con ubicación asignada" tone="slate" />
      </View>

      <SectionCard title="Censo en tiempo real" subtitle="Tarjetas optimizadas para entrar a cada expediente sin ruido visual.">
        {loading ? <FeedbackMessage text="Cargando pacientes..." /> : null}
        {error ? <FeedbackMessage type="error" text={error} /> : null}
      </SectionCard>

      <View style={styles.list}>
        {!loading && patients.length === 0 ? (
          <EmptyState
            title="No hay pacientes cargados"
            description="Crea el primer expediente desde el drawer o con el acceso rápido superior."
            icon="people-outline"
          />
        ) : null}
        {patients.map((patient) => (
          <PatientCard key={patient.id} patient={patient} />
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  actionRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  metricsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  list: {
    gap: 14,
  },
});

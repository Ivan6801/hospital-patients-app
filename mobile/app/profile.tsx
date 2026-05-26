import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import { fetchProfile } from "../src/api/client";
import {
  DrawerToggleButton,
  FeedbackMessage,
  InfoRow,
  MetricCard,
  PageHeader,
  Screen,
  SecondaryButton,
  SectionCard,
} from "../src/components/ui";
import { useAuth } from "../src/context/AuthContext";
import { colors } from "../src/theme/colors";
import type { StaffUser } from "../src/types/auth";

export default function ProfileScreen() {
  const router = useRouter();
  const { isAuthenticated, isReady, user } = useAuth();
  const [profile, setProfile] = useState<StaffUser | null>(user);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isReady && !isAuthenticated) {
      router.replace("/login");
      return;
    }

    async function loadProfile() {
      try {
        const data = (await fetchProfile()) as StaffUser;
        setProfile(data);
      } catch {
        setError("Mostrando perfil almacenado localmente.");
      }
    }

    if (isAuthenticated) {
      loadProfile();
    }
  }, [isAuthenticated, isReady, router]);

  if (isReady && !isAuthenticated) {
    return null;
  }

  return (
    <Screen>
      <PageHeader
        eyebrow="Cuenta"
        title="Mi perfil"
        subtitle="Credenciales del colaborador, área operativa y contexto para trabajar desde el drawer principal."
        leftSlot={<DrawerToggleButton />}
        rightSlot={<SecondaryButton label="Pacientes" href="/patients" icon="people-outline" />}
      />

      {error ? <FeedbackMessage type="error" text={error} /> : null}

      <SectionCard tone="contrast">
        <Text style={styles.heroName}>
          {profile?.profile?.full_name || `${profile?.first_name || ""} ${profile?.last_name || ""}`.trim() || "Sin nombre"}
        </Text>
        <Text style={styles.heroRole}>{profile?.profile?.role || "staff"}</Text>
        <Text style={styles.heroText}>
          Operación actual en {profile?.profile?.department || "departamento no asignado"} con acceso al censo, agenda y expedientes.
        </Text>
        <View style={styles.metricRow}>
          <MetricCard label="Departamento" value={profile?.profile?.department || "Sin asignar"} tone="teal" />
          <MetricCard label="Clave interna" value={profile?.profile?.employee_code || "Sin registro"} tone="slate" />
        </View>
      </SectionCard>

      <SectionCard title="Datos personales">
        <InfoRow
          label="Nombre"
          value={profile?.profile?.full_name || `${profile?.first_name || ""} ${profile?.last_name || ""}`.trim() || "-"}
          highlight
        />
        <InfoRow label="Usuario" value={profile?.username || "-"} />
        <InfoRow label="Correo" value={profile?.email || "No disponible"} />
      </SectionCard>

      <SectionCard title="Perfil clínico">
        <InfoRow label="Rol" value={profile?.profile?.role || "staff"} highlight />
        <InfoRow label="Departamento" value={profile?.profile?.department || "Sin asignar"} />
        <InfoRow label="Clave" value={profile?.profile?.employee_code || "Sin registro"} />
        <View style={styles.actions}>
          <SecondaryButton label="Ir a citas" href="/appointments" icon="calendar-outline" />
          <SecondaryButton label="Cerrar sesión" href="/logout" icon="log-out-outline" />
        </View>
      </SectionCard>
    </Screen>
  );
}

const styles = StyleSheet.create({
  heroName: {
    color: colors.text,
    fontSize: 26,
    fontWeight: "800",
  },
  heroRole: {
    alignSelf: "flex-start",
    color: colors.secondary,
    fontSize: 13,
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 1.1,
  },
  heroText: {
    color: colors.secondary,
    fontSize: 14,
    lineHeight: 20,
  },
  metricRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  actions: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
});

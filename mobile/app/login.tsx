import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import { FeedbackMessage, InputField, MetricCard, PrimaryButton, Screen, SectionCard } from "../src/components/ui";
import { useAuth } from "../src/context/AuthContext";
import { colors } from "../src/theme/colors";

export default function LoginScreen() {
  const router = useRouter();
  const { isAuthenticated, login } = useAuth();
  const [username, setUsername] = useState("adminhospital");
  const [password, setPassword] = useState("Admin12345!");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isAuthenticated) {
      router.replace("/patients");
    }
  }, [isAuthenticated, router]);

  async function handleLogin() {
    setLoading(true);
    setError("");

    try {
      await login(username, password);
      router.replace("/patients");
    } catch {
      setError("No se pudo iniciar sesión. Verifica que el backend esté activo.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Screen scroll={false} style={styles.container}>
      <View style={styles.heroBlock}>
        <View style={styles.hero}>
          <Text style={styles.kicker}>CareFlow Hospital</Text>
          <Text style={styles.title}>Acceso clínico del personal</Text>
          <Text style={styles.subtitle}>
            Inicia sesión para trabajar con un drawer operacional, expedientes limpios y una agenda pensada para uso real.
          </Text>
        </View>

        <View style={styles.metricsRow}>
          <MetricCard label="Módulos" value="3" helper="Pacientes, citas y perfil" tone="teal" />
          <MetricCard label="Acceso" value="Seguro" helper="Sesión local con tokens" tone="slate" />
        </View>

        <SectionCard title="Iniciar sesión" subtitle="Panel clínico con pacientes, perfil del staff y agenda operativa.">
          <InputField
            autoCapitalize="none"
            onChangeText={setUsername}
            placeholder="Usuario"
            label="Usuario"
            value={username}
          />
          <InputField
            onChangeText={setPassword}
            placeholder="Contraseña"
            label="Contraseña"
            secureTextEntry
            value={password}
          />

          {error ? <FeedbackMessage type="error" text={error} /> : null}

          <PrimaryButton label={loading ? "Entrando..." : "Entrar al sistema"} onPress={handleLogin} disabled={loading} />

          <Text style={styles.hint}>Demo: `adminhospital` / `Admin12345!` después de correr el seed.</Text>
        </SectionCard>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
  },
  heroBlock: {
    gap: 20,
    justifyContent: "center",
    flex: 1,
  },
  hero: {
    gap: 10,
  },
  kicker: {
    color: colors.secondary,
    textTransform: "uppercase",
    letterSpacing: 1.4,
    fontSize: 12,
    fontWeight: "700",
  },
  title: {
    color: colors.text,
    fontSize: 34,
    fontWeight: "800",
  },
  subtitle: {
    color: colors.muted,
    fontSize: 16,
    lineHeight: 22,
  },
  metricsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  hint: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 18,
  },
});

import { useRouter } from "expo-router";
import { useEffect } from "react";
import { Text } from "react-native";

import { PageHeader, Screen, SectionCard } from "../src/components/ui";
import { useAuth } from "../src/context/AuthContext";

export default function LogoutScreen() {
  const router = useRouter();
  const { logout } = useAuth();

  useEffect(() => {
    async function closeSession() {
      await logout();
      router.replace("/login");
    }

    closeSession();
  }, [logout, router]);

  return (
    <Screen scroll={false} style={{ justifyContent: "center" }}>
      <PageHeader eyebrow="Seguridad" title="Cerrando sesión" subtitle="Estamos limpiando la sesión activa del dispositivo." />
      <SectionCard>
        <Text>Redirigiendo al acceso del personal...</Text>
      </SectionCard>
    </Screen>
  );
}

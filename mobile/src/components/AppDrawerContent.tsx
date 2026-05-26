import { Ionicons } from "@expo/vector-icons";
import { DrawerContentComponentProps, DrawerContentScrollView, DrawerItem, DrawerItemList } from "@react-navigation/drawer";
import { useRouter } from "expo-router";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";

import { useAuth } from "../context/AuthContext";
import { colors } from "../theme/colors";

export function AppDrawerContent(props: DrawerContentComponentProps) {
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();

  return (
    <DrawerContentScrollView
      {...props}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <View style={styles.brandBadge}>
          <Ionicons color={colors.drawerAccent} name="pulse-outline" size={18} />
          <Text style={styles.brandText}>CareFlow</Text>
        </View>
        <Text style={styles.name}>{user?.profile?.full_name || user?.username || "Staff"}</Text>
        <Text style={styles.meta}>{user?.profile?.role || "staff"} · {user?.profile?.department || "Operaciones clínicas"}</Text>
        <Text style={styles.supportText}>Centro de control para expedientes, agenda y seguimiento del personal.</Text>
      </View>

      <View style={styles.quickActions}>
        <Pressable onPress={() => router.push("/new-patient")} style={styles.quickAction}>
          <Ionicons color={colors.white} name="person-add-outline" size={18} />
          <Text style={styles.quickActionText}>Nuevo paciente</Text>
        </Pressable>
        <Pressable onPress={() => router.push("/appointment/new")} style={styles.quickActionSecondary}>
          <Ionicons color={colors.drawerAccent} name="calendar-outline" size={18} />
          <Text style={styles.quickActionSecondaryText}>Nueva cita</Text>
        </Pressable>
      </View>

      <View style={styles.navigationBlock}>
        <Text style={styles.sectionLabel}>Navegación principal</Text>
        <DrawerItemList {...props} />
      </View>

      {isAuthenticated ? (
        <DrawerItem
          label="Cerrar sesión"
          onPress={() => router.push("/logout")}
          icon={({ color, size }) => <Ionicons color={color} name="log-out-outline" size={size} />}
          labelStyle={styles.logoutLabel}
          style={styles.logoutItem}
          inactiveTintColor="#fecaca"
        />
      ) : null}

      <View style={styles.footer}>
        <Text style={styles.footerTitle}>Sesión protegida</Text>
        <Text style={styles.footerText}>Acceso rápido por drawer, flujos clínicos visibles y salida segura del dispositivo.</Text>
      </View>
    </DrawerContentScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
    padding: 18,
    paddingTop: Platform.select({ ios: 12, android: 6, default: 18 }),
    backgroundColor: colors.drawer,
  },
  header: {
    gap: 10,
    borderRadius: 24,
    padding: 20,
    backgroundColor: colors.drawerSurface,
    borderWidth: 1,
    borderColor: "rgba(143, 164, 189, 0.14)",
  },
  brandBadge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 8,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 7,
    backgroundColor: "rgba(103, 232, 249, 0.08)",
  },
  brandText: {
    color: colors.white,
    fontSize: 13,
    fontWeight: "800",
    letterSpacing: 0.4,
  },
  name: {
    color: colors.white,
    fontSize: 24,
    fontWeight: "800",
  },
  meta: {
    color: "#d5deeb",
    fontSize: 14,
    lineHeight: 20,
  },
  supportText: {
    color: colors.drawerMuted,
    fontSize: 13,
    lineHeight: 19,
  },
  quickActions: {
    gap: 10,
    marginTop: 18,
  },
  quickAction: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: Platform.select({ ios: 15, android: 13, default: 14 }),
    backgroundColor: colors.primary,
  },
  quickActionText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: "800",
  },
  quickActionSecondary: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: Platform.select({ ios: 15, android: 13, default: 14 }),
    backgroundColor: "rgba(255,255,255,0.04)",
    borderWidth: 1,
    borderColor: "rgba(143, 164, 189, 0.18)",
  },
  quickActionSecondaryText: {
    color: colors.drawerAccent,
    fontSize: 14,
    fontWeight: "800",
  },
  navigationBlock: {
    flex: 1,
    marginTop: 22,
    paddingTop: 6,
  },
  sectionLabel: {
    color: colors.drawerMuted,
    fontSize: 12,
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 1.1,
    marginBottom: 10,
    marginLeft: 4,
  },
  logoutItem: {
    marginTop: 12,
    borderTopWidth: 1,
    borderTopColor: "rgba(143, 164, 189, 0.16)",
    borderRadius: 0,
    paddingTop: 14,
  },
  logoutLabel: {
    fontWeight: "800",
  },
  footer: {
    marginTop: 18,
    gap: 6,
    borderRadius: 18,
    padding: 16,
    backgroundColor: "rgba(255,255,255,0.04)",
  },
  footerTitle: {
    color: colors.white,
    fontSize: 14,
    fontWeight: "800",
  },
  footerText: {
    color: colors.drawerMuted,
    fontSize: 12,
    lineHeight: 18,
  },
});

import "react-native-gesture-handler";

import { Ionicons } from "@expo/vector-icons";
import { Drawer } from "expo-router/drawer";
import { StatusBar } from "expo-status-bar";
import { ComponentProps } from "react";
import { Platform } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { AppDrawerContent } from "../src/components/AppDrawerContent";
import { AuthProvider } from "../src/context/AuthContext";
import { colors } from "../src/theme/colors";

function drawerIcon(name: ComponentProps<typeof Ionicons>["name"]) {
  const DrawerIcon = ({ color, size }: { color: string; size: number }) => (
    <Ionicons color={color} name={name} size={size} />
  );

  DrawerIcon.displayName = `${String(name)}DrawerIcon`;
  return DrawerIcon;
}

function renderDrawerContent(props: Parameters<typeof AppDrawerContent>[0]) {
  return <AppDrawerContent {...props} />;
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <StatusBar style="light" />
        <Drawer
          drawerContent={renderDrawerContent}
          screenOptions={{
            headerShown: false,
            sceneStyle: { backgroundColor: colors.background },
            drawerType: Platform.select({ ios: "slide", android: "front", default: "slide" }),
            swipeEdgeWidth: Platform.select({ ios: 96, android: 72, default: 88 }),
            overlayColor: Platform.select({
              ios: "rgba(11, 18, 32, 0.32)",
              android: "rgba(11, 18, 32, 0.42)",
              default: "rgba(11, 18, 32, 0.38)",
            }),
            drawerStyle: {
              width: Platform.select({ ios: 320, android: 304, default: 320 }),
              backgroundColor: colors.drawer,
            },
            drawerActiveBackgroundColor: "rgba(103, 232, 249, 0.14)",
            drawerActiveTintColor: colors.white,
            drawerInactiveTintColor: "#d5deeb",
            drawerLabelStyle: {
              marginLeft: -10,
              fontSize: 15,
              fontWeight: "800",
            },
            drawerItemStyle: {
              borderRadius: 16,
              marginHorizontal: 0,
            },
          }}
        >
          <Drawer.Screen
            name="index"
            options={{
              drawerItemStyle: { display: "none" },
              swipeEnabled: false,
            }}
          />
          <Drawer.Screen
            name="patients"
            options={{
              title: "Pacientes",
              drawerIcon: drawerIcon("people-outline"),
            }}
          />
          <Drawer.Screen
            name="appointments"
            options={{
              title: "Citas",
              drawerIcon: drawerIcon("calendar-clear-outline"),
            }}
          />
          <Drawer.Screen
            name="profile"
            options={{
              title: "Mi perfil",
              drawerIcon: drawerIcon("person-circle-outline"),
            }}
          />
          <Drawer.Screen
            name="login"
            options={{
              drawerItemStyle: { display: "none" },
              swipeEnabled: false,
            }}
          />
          <Drawer.Screen
            name="logout"
            options={{
              drawerItemStyle: { display: "none" },
              swipeEnabled: false,
            }}
          />
          <Drawer.Screen
            name="new-patient"
            options={{
              drawerItemStyle: { display: "none" },
            }}
          />
          <Drawer.Screen
            name="patient/[id]"
            options={{
              drawerItemStyle: { display: "none" },
            }}
          />
          <Drawer.Screen
            name="appointment/new"
            options={{
              drawerItemStyle: { display: "none" },
            }}
          />
          <Drawer.Screen
            name="appointment/[id]"
            options={{
              drawerItemStyle: { display: "none" },
            }}
          />
        </Drawer>
      </AuthProvider>
    </SafeAreaProvider>
  );
}

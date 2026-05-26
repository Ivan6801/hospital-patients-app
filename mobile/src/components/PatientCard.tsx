import { Link } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";

import { StatusPill } from "./ui";
import type { PatientListItem } from "../types/patient";
import { colors } from "../theme/colors";
import { statusLabel } from "../utils/format";

const platformCardSurface = Platform.select({
  ios: {
    shadowColor: colors.shadow,
    shadowOpacity: 0.1,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 12 },
  },
  android: {
    elevation: 4,
  },
  default: {
    shadowColor: colors.shadow,
    shadowOpacity: 0.08,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 12 },
    elevation: 3,
  },
});

type Props = {
  patient: PatientListItem;
};

export function PatientCard({ patient }: Props) {
  return (
    <Link href={`/patient/${patient.id}`} asChild>
      <Pressable style={styles.card}>
        <View style={styles.cardAccent} />
        <View style={styles.header}>
          <View style={styles.nameBlock}>
            <View style={styles.identityRow}>
              <Text style={styles.name}>
                {patient.first_name} {patient.last_name}
              </Text>
              <View style={styles.recordBadge}>
                <Text style={styles.record}>MRN {patient.medical_record_number}</Text>
              </View>
            </View>
            <Text style={styles.meta}>Médico tratante: {patient.attending_doctor_name || "Pendiente"}</Text>
          </View>
          <StatusPill label={statusLabel(patient.status)} />
        </View>

        <View style={styles.footer}>
          <View style={styles.roomBadge}>
            <Ionicons color={colors.secondary} name="bed-outline" size={14} />
            <Text style={styles.roomText}>{patient.room_number || "Sin habitación"}</Text>
          </View>
          <View style={styles.linkHint}>
            <Text style={styles.linkHintText}>Ver expediente</Text>
            <Ionicons color={colors.secondary} name="arrow-forward-outline" size={14} />
          </View>
        </View>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 24,
    padding: 18,
    gap: 12,
    ...platformCardSurface,
    borderWidth: 1,
    borderColor: "rgba(148, 163, 184, 0.1)",
    overflow: "hidden",
  },
  cardAccent: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 5,
    backgroundColor: colors.primary,
  },
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 12,
  },
  nameBlock: {
    flex: 1,
    gap: 6,
  },
  identityRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 8,
  },
  name: {
    flex: 1,
    fontSize: 18,
    fontWeight: "800",
    color: colors.text,
  },
  recordBadge: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1,
    borderColor: colors.border,
  },
  record: {
    color: colors.secondary,
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 0.7,
  },
  meta: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 20,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 10,
    paddingTop: 4,
  },
  roomBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: colors.tint,
  },
  roomText: {
    color: colors.secondary,
    fontSize: 13,
    fontWeight: "800",
  },
  linkHint: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  linkHintText: {
    color: colors.secondary,
    fontSize: 13,
    fontWeight: "800",
  },
});

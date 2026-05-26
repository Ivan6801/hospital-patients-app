import { Ionicons } from "@expo/vector-icons";
import { DrawerActions, useNavigation } from "@react-navigation/native";
import { Link } from "expo-router";
import { ComponentProps, ReactNode } from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleProp,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { colors } from "../theme/colors";

const platformCardShadow = Platform.select({
  ios: {
    shadowColor: colors.shadow,
    shadowOpacity: 0.1,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 12 },
  },
  android: {
    elevation: 5,
  },
  default: {
    shadowColor: colors.shadow,
    shadowOpacity: 0.08,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 12 },
    elevation: 4,
  },
});

const platformHeaderShadow = Platform.select({
  ios: {
    shadowColor: colors.shadow,
    shadowOpacity: 0.24,
    shadowRadius: 28,
    shadowOffset: { width: 0, height: 18 },
  },
  android: {
    elevation: 10,
  },
  default: {
    shadowColor: colors.shadow,
    shadowOpacity: 0.22,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 16 },
    elevation: 8,
  },
});

type IconName = ComponentProps<typeof Ionicons>["name"];

type ScreenProps = {
  children: ReactNode;
  scroll?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function Screen({ children, scroll = true, style }: ScreenProps) {
  const content = <View style={[styles.screenContent, style]}>{children}</View>;

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.backgroundTopOrb} />
      <View style={styles.backgroundBottomOrb} />
      <View style={styles.backgroundPanel} />
      {scroll ? (
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {content}
        </ScrollView>
      ) : (
        content
      )}
    </SafeAreaView>
  );
}

type HeaderProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  leftSlot?: ReactNode;
  rightSlot?: ReactNode;
};

export function PageHeader({ eyebrow, title, subtitle, leftSlot, rightSlot }: HeaderProps) {
  return (
    <View style={styles.headerCard}>
      <View style={styles.headerGlowPrimary} />
      <View style={styles.headerGlowSecondary} />
      <View style={styles.headerRow}>
        {leftSlot ? <View style={styles.headerAction}>{leftSlot}</View> : null}
        <View style={styles.headerTextBlock}>
          {eyebrow ? <Text style={styles.eyebrow}>{eyebrow}</Text> : null}
          <Text style={styles.pageTitle}>{title}</Text>
          {subtitle ? <Text style={styles.pageSubtitle}>{subtitle}</Text> : null}
        </View>
        {rightSlot ? <View style={styles.headerAction}>{rightSlot}</View> : null}
      </View>
    </View>
  );
}

export function DrawerToggleButton() {
  const navigation = useNavigation();

  return (
    <Pressable onPress={() => navigation.dispatch(DrawerActions.toggleDrawer())} style={styles.drawerToggle}>
      <Ionicons color={colors.white} name="grid-outline" size={20} />
      <Text style={styles.drawerToggleLabel}>Panel</Text>
    </Pressable>
  );
}

export function SectionCard({
  children,
  title,
  subtitle,
  style,
  tone = "default",
}: {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  style?: StyleProp<ViewStyle>;
  tone?: "default" | "contrast";
}) {
  return (
    <View style={[styles.card, tone === "contrast" ? styles.cardContrast : null, style]}>
      {title ? <Text style={[styles.cardTitle, tone === "contrast" ? styles.cardTitleContrast : null]}>{title}</Text> : null}
      {subtitle ? (
        <Text style={[styles.cardSubtitle, tone === "contrast" ? styles.cardSubtitleContrast : null]}>{subtitle}</Text>
      ) : null}
      {children}
    </View>
  );
}

export function MetricCard({
  label,
  value,
  helper,
  tone = "default",
}: {
  label: string;
  value: string | number;
  helper?: string;
  tone?: "default" | "teal" | "amber" | "slate";
}) {
  const toneStyle =
    tone === "teal" ? styles.metricTeal : tone === "amber" ? styles.metricAmber : tone === "slate" ? styles.metricSlate : null;

  return (
    <View style={[styles.metricCard, toneStyle]}>
      <Text style={styles.metricLabel}>{label}</Text>
      <Text style={styles.metricValue}>{value}</Text>
      {helper ? <Text style={styles.metricHelper}>{helper}</Text> : null}
    </View>
  );
}

export function InfoRow({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={[styles.infoValue, highlight ? styles.infoValueHighlight : null]}>{value}</Text>
    </View>
  );
}

export function EmptyState({
  title,
  description,
  icon = "file-tray-outline",
}: {
  title: string;
  description: string;
  icon?: IconName;
}) {
  return (
    <View style={styles.emptyState}>
      <View style={styles.emptyIconWrap}>
        <Ionicons color={colors.secondary} name={icon} size={22} />
      </View>
      <Text style={styles.emptyTitle}>{title}</Text>
      <Text style={styles.emptyDescription}>{description}</Text>
    </View>
  );
}

export function PrimaryButton({
  label,
  onPress,
  disabled,
  icon = "arrow-forward-outline",
}: {
  label: string;
  onPress?: () => void;
  disabled?: boolean;
  icon?: IconName;
}) {
  return (
    <Pressable onPress={onPress} disabled={disabled} style={[styles.primaryButton, disabled ? styles.disabled : null]}>
      <Text style={styles.primaryButtonText}>{label}</Text>
      <Ionicons color={colors.white} name={icon} size={16} />
    </Pressable>
  );
}

export function SecondaryButton({
  label,
  onPress,
  href,
  icon,
}: {
  label: string;
  onPress?: () => void;
  href?: string;
  icon?: IconName;
}) {
  const button = (
    <Pressable onPress={onPress} style={styles.secondaryButton}>
      {icon ? <Ionicons color={colors.secondary} name={icon} size={16} /> : null}
      <Text style={styles.secondaryButtonText}>{label}</Text>
    </Pressable>
  );

  if (href) {
    return (
      <Link href={href as never} asChild>
        {button}
      </Link>
    );
  }

  return button;
}

export function InputField({ label, style, ...props }: TextInputProps & { label: string }) {
  return (
    <View style={styles.fieldBlock}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput placeholderTextColor={colors.muted} style={[styles.input, style]} {...props} />
    </View>
  );
}

export function TextAreaField({ label, style, ...props }: TextInputProps & { label: string }) {
  return (
    <InputField
      label={label}
      multiline
      numberOfLines={4}
      style={[styles.input, styles.textarea, style]}
      textAlignVertical="top"
      {...props}
    />
  );
}

function inferStatusTone(label: string) {
  const value = label.toLowerCase();
  if (value.includes("critic") || value.includes("cancel")) {
    return "alert";
  }
  if (value.includes("alta") || value.includes("complet")) {
    return "success";
  }
  if (value.includes("observ") || value.includes("curso")) {
    return "warning";
  }
  return "default";
}

export function StatusPill({ label }: { label: string }) {
  const tone = inferStatusTone(label);

  return (
    <View
      style={[
        styles.pill,
        tone === "alert" ? styles.pillAlert : null,
        tone === "success" ? styles.pillSuccess : null,
        tone === "warning" ? styles.pillWarning : null,
      ]}
    >
      <Text
        style={[
          styles.pillText,
          tone === "alert" ? styles.pillTextAlert : null,
          tone === "success" ? styles.pillTextSuccess : null,
          tone === "warning" ? styles.pillTextWarning : null,
        ]}
      >
        {label}
      </Text>
    </View>
  );
}

export function SegmentedSelector<T extends string | number>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { label: string; value: T }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <View style={styles.fieldBlock}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <View style={styles.segmentedWrap}>
        {options.map((option) => {
          const active = option.value === value;

          return (
            <Pressable
              key={String(option.value)}
              onPress={() => onChange(option.value)}
              style={[styles.segment, active ? styles.segmentActive : null]}
            >
              <Text style={[styles.segmentText, active ? styles.segmentTextActive : null]}>{option.label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export function OptionList<T extends number | string>({
  label,
  helper,
  options,
  value,
  onChange,
}: {
  label: string;
  helper?: string;
  options: { label: string; value: T; description?: string }[];
  value: T | null;
  onChange: (value: T | null) => void;
}) {
  return (
    <View style={styles.fieldBlock}>
      <Text style={styles.fieldLabel}>{label}</Text>
      {helper ? <Text style={styles.helperText}>{helper}</Text> : null}
      <View style={styles.optionList}>
        <Pressable
          onPress={() => onChange(null)}
          style={[styles.optionCard, value === null ? styles.optionCardActive : null]}
        >
          <Text style={[styles.optionTitle, value === null ? styles.optionTitleActive : null]}>Sin asignar</Text>
        </Pressable>
        {options.map((option) => {
          const active = option.value === value;

          return (
            <Pressable
              key={String(option.value)}
              onPress={() => onChange(option.value)}
              style={[styles.optionCard, active ? styles.optionCardActive : null]}
            >
              <Text style={[styles.optionTitle, active ? styles.optionTitleActive : null]}>{option.label}</Text>
              {option.description ? <Text style={styles.optionDescription}>{option.description}</Text> : null}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export function FeedbackMessage({ type = "default", text }: { type?: "default" | "error"; text: string }) {
  return <Text style={type === "error" ? styles.errorText : styles.feedbackText}>{text}</Text>;
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  backgroundTopOrb: {
    position: "absolute",
    top: -100,
    right: -40,
    width: 240,
    height: 240,
    borderRadius: 999,
    backgroundColor: colors.tintStrong,
    opacity: 0.8,
  },
  backgroundBottomOrb: {
    position: "absolute",
    bottom: -120,
    left: -80,
    width: 280,
    height: 280,
    borderRadius: 999,
    backgroundColor: colors.backgroundDeep,
    opacity: 0.7,
  },
  backgroundPanel: {
    position: "absolute",
    top: Platform.select({ ios: 132, android: 148, default: 140 }),
    left: 18,
    right: 18,
    bottom: 18,
    borderRadius: 34,
    backgroundColor: "rgba(255,255,255,0.42)",
  },
  scrollContent: {
    padding: 18,
    paddingBottom: Platform.select({ ios: 42, android: 30, default: 36 }),
  },
  screenContent: {
    gap: 18,
    padding: 4,
  },
  headerCard: {
    overflow: "hidden",
    backgroundColor: colors.drawer,
    borderRadius: 30,
    padding: 22,
    borderWidth: 1,
    borderColor: "rgba(143, 164, 189, 0.14)",
    ...platformHeaderShadow,
  },
  headerGlowPrimary: {
    position: "absolute",
    top: -40,
    right: -10,
    width: 180,
    height: 180,
    borderRadius: 999,
    backgroundColor: "rgba(103, 232, 249, 0.12)",
  },
  headerGlowSecondary: {
    position: "absolute",
    bottom: -30,
    left: -20,
    width: 130,
    height: 130,
    borderRadius: 999,
    backgroundColor: "rgba(15, 118, 110, 0.28)",
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 16,
  },
  headerAction: {
    flexShrink: 0,
  },
  headerTextBlock: {
    flex: 1,
    gap: 8,
  },
  eyebrow: {
    color: colors.drawerAccent,
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1.4,
    textTransform: "uppercase",
  },
  pageTitle: {
    color: colors.white,
    fontSize: 30,
    fontWeight: "800",
    lineHeight: 34,
  },
  pageSubtitle: {
    color: "#d5deeb",
    fontSize: 15,
    lineHeight: 22,
  },
  drawerToggle: {
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    minWidth: 68,
    paddingHorizontal: 14,
    paddingVertical: Platform.select({ ios: 12, android: 10, default: 11 }),
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.08)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
  },
  drawerToggleLabel: {
    color: "#d5deeb",
    fontSize: 11,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 26,
    padding: 18,
    gap: 12,
    borderWidth: 1,
    borderColor: "rgba(148, 163, 184, 0.12)",
    ...platformCardShadow,
  },
  cardContrast: {
    backgroundColor: colors.surfaceAlt,
    borderColor: colors.border,
  },
  cardTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: "800",
  },
  cardTitleContrast: {
    color: colors.secondary,
  },
  cardSubtitle: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 20,
  },
  cardSubtitleContrast: {
    color: colors.secondary,
  },
  metricCard: {
    minWidth: 148,
    flex: 1,
    gap: 8,
    borderRadius: 22,
    padding: 16,
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1,
    borderColor: colors.border,
  },
  metricTeal: {
    backgroundColor: colors.tint,
    borderColor: "rgba(15, 118, 110, 0.14)",
  },
  metricAmber: {
    backgroundColor: "#fff4dd",
    borderColor: "rgba(180, 83, 9, 0.14)",
  },
  metricSlate: {
    backgroundColor: "#edf2f7",
    borderColor: "rgba(22, 78, 99, 0.12)",
  },
  metricLabel: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 1.1,
  },
  metricValue: {
    color: colors.text,
    fontSize: 28,
    fontWeight: "800",
  },
  metricHelper: {
    color: colors.secondary,
    fontSize: 13,
    lineHeight: 18,
  },
  infoRow: {
    gap: 4,
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(213, 224, 234, 0.8)",
  },
  infoLabel: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  infoValue: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "600",
  },
  infoValueHighlight: {
    color: colors.secondary,
  },
  emptyState: {
    alignItems: "center",
    gap: 10,
    borderRadius: 24,
    padding: 24,
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1,
    borderColor: colors.border,
  },
  emptyIconWrap: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.tint,
  },
  emptyTitle: {
    color: colors.text,
    fontSize: 17,
    fontWeight: "800",
  },
  emptyDescription: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 20,
    textAlign: "center",
  },
  primaryButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: colors.primary,
    borderRadius: 18,
    paddingHorizontal: 18,
    paddingVertical: 15,
  },
  primaryButtonText: {
    color: colors.white,
    fontSize: 15,
    fontWeight: "800",
  },
  secondaryButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderRadius: 16,
    paddingHorizontal: 15,
    paddingVertical: 12,
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1,
    borderColor: colors.border,
  },
  secondaryButtonText: {
    color: colors.secondary,
    fontSize: 14,
    fontWeight: "800",
  },
  disabled: {
    opacity: 0.65,
  },
  fieldBlock: {
    gap: 8,
  },
  fieldLabel: {
    color: colors.text,
    fontSize: 14,
    fontWeight: "800",
  },
  helperText: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 18,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: Platform.select({ ios: 16, android: 13, default: 14 }),
    fontSize: 15,
    color: colors.text,
    backgroundColor: colors.surfaceAlt,
  },
  textarea: {
    minHeight: 112,
  },
  pill: {
    alignSelf: "flex-start",
    backgroundColor: "#eaf3ff",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
  },
  pillAlert: {
    backgroundColor: "#fee2e2",
  },
  pillSuccess: {
    backgroundColor: "#dcfce7",
  },
  pillWarning: {
    backgroundColor: "#ffedd5",
  },
  pillText: {
    color: colors.secondary,
    fontSize: 12,
    fontWeight: "800",
  },
  pillTextAlert: {
    color: colors.danger,
  },
  pillTextSuccess: {
    color: colors.success,
  },
  pillTextWarning: {
    color: colors.warning,
  },
  segmentedWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  segment: {
    borderRadius: 15,
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1,
    borderColor: colors.border,
  },
  segmentActive: {
    backgroundColor: colors.secondary,
    borderColor: colors.secondary,
  },
  segmentText: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: "700",
  },
  segmentTextActive: {
    color: colors.white,
  },
  optionList: {
    gap: 10,
  },
  optionCard: {
    gap: 4,
    borderRadius: 18,
    padding: 14,
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1,
    borderColor: colors.border,
  },
  optionCardActive: {
    backgroundColor: colors.tint,
    borderColor: colors.primary,
  },
  optionTitle: {
    color: colors.text,
    fontSize: 14,
    fontWeight: "800",
  },
  optionTitleActive: {
    color: colors.secondary,
  },
  optionDescription: {
    color: colors.muted,
    fontSize: 13,
  },
  feedbackText: {
    color: colors.muted,
    fontSize: 14,
  },
  errorText: {
    color: colors.danger,
    fontSize: 14,
  },
});

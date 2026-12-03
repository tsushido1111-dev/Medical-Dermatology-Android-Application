import React from "react";
import { Pressable, Text, StyleSheet, ActivityIndicator, ViewStyle } from "react-native";
import { colors } from "../constants/theme";

type Props = {
  title: string;
  onPress: () => void;
  variant?: "primary" | "secondary" | "outline" | "danger";
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
};

export default function AppButton({ title, onPress, variant = "primary", disabled, loading, style }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.base,
        variant === "primary" && styles.primary,
        variant === "secondary" && styles.secondary,
        variant === "outline" && styles.outline,
        variant === "danger" && styles.danger,
        (disabled || loading) && styles.disabled,
        pressed && !disabled && styles.pressed,
        style
      ]}
    >
      {loading ? <ActivityIndicator color={variant === "outline" ? colors.primary : "#FFFFFF"} /> :
        <Text style={[styles.label, variant === "outline" && styles.outlineLabel, variant === "secondary" && styles.secondaryLabel, variant === "danger" && styles.dangerLabel]}>{title}</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { minHeight: 52, borderRadius: 16, alignItems: "center", justifyContent: "center", paddingHorizontal: 18 },
  primary: { backgroundColor: colors.primary },
  secondary: { backgroundColor: colors.primarySoft },
  outline: { borderWidth: 1, borderColor: colors.primary, backgroundColor: "transparent" },
  danger: { backgroundColor: colors.dangerSoft },
  label: { color: "#FFFFFF", fontSize: 15, fontWeight: "800" },
  outlineLabel: { color: colors.primary },
  secondaryLabel: { color: colors.primaryDark },
  dangerLabel: { color: colors.danger },
  disabled: { opacity: 0.45 },
  pressed: { opacity: 0.82, transform: [{ scale: 0.99 }] }
});

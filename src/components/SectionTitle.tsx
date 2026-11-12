import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { colors } from "../constants/theme";

export default function SectionTitle({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
  return (
    <View style={styles.row}>
      <Text style={styles.title}>{title}</Text>
      {action ? <Text onPress={onAction} style={styles.action}>{action}</Text> : null}
    </View>
  );
}
const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 14 },
  title: { color: colors.ink, fontSize: 19, fontWeight: "800" },
  action: { color: colors.primary, fontSize: 13, fontWeight: "700" }
});

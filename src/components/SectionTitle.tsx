import React from "react";
import { Text, View, Pressable, StyleSheet } from "react-native";
import { theme } from "@/constants/theme";

type SectionTitleProps = {
  title: string;
  action?: React.ReactNode;
  onAction?: () => void;
};

export function SectionTitle({ title, action, onAction }: SectionTitleProps) {
  return (
    <View style={s.row}>
      <Text style={s.title}>{title}</Text>
      {action ? (
        onAction ? (
          <Pressable onPress={onAction}>
            {typeof action === "string" ? <Text style={s.action}>{action}</Text> : action}
          </Pressable>
        ) : typeof action === "string" ? (
          <Text style={s.action}>{action}</Text>
        ) : (
          action
        )
      ) : null}
    </View>
  );
}

const s = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 18,
    marginBottom: 12,
  },
  title: {
    fontSize: 17,
    fontWeight: "800",
    color: theme.ink,
  },
  action: {
    fontSize: 13,
    fontWeight: "600",
    color: theme.blue,
  },
});

export default SectionTitle;

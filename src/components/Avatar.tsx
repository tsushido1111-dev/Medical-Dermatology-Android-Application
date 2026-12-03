import React from "react";
import { View, Text, StyleSheet } from "react-native";

type Props = { initials: string; color?: string; size?: number };

export default function Avatar({ initials, color = "#DCEFEB", size = 54 }: Props) {
  return (
    <View style={[styles.avatar, { width: size, height: size, borderRadius: size / 2, backgroundColor: color }]}>
      <Text style={[styles.text, { fontSize: size * 0.29 }]}>{initials}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: { alignItems: "center", justifyContent: "center" },
  text: { color: "#285C59", fontWeight: "800" }
});

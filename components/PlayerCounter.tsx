// /components/PlayerCounter.tsx
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function PlayerCounter({
  value,
  setValue,
  min = 1,
  max = 22,
}: {
  value: number;
  setValue: (v: number) => void;
  min?: number;
  max?: number;
}) {
  return (
    <View style={styles.row}>
      <TouchableOpacity
        style={[styles.btn, value <= min && styles.disabled]}
        onPress={() => value > min && setValue(value - 1)}
        disabled={value <= min}
      >
        <Text style={styles.btnText}>-</Text>
      </TouchableOpacity>

      <Text style={styles.value}>{value}</Text>

      <TouchableOpacity
        style={[styles.btn, value >= max && styles.disabled]}
        onPress={() => value < max && setValue(value + 1)}
        disabled={value >= max}
      >
        <Text style={styles.btnText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 12 },
  btn: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: "#fff",
  },
  disabled: { opacity: 0.4 },
  btnText: { fontSize: 20, fontWeight: "700" },
  value: { marginHorizontal: 12, fontSize: 16, fontWeight: "700" },
});

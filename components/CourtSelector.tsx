// /components/CourtSelector.tsx
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function CourtSelector({
  selected,
  onSelect,
  courts = ["Court A", "Court B"],
}: {
  selected: string;
  onSelect: (court: string) => void;
  courts?: string[];
}) {
  return (
    <View style={styles.container}>
      {courts.map((court) => {
        const active = selected === court;
        return (
          <TouchableOpacity
            key={court}
            onPress={() => onSelect(court)}
            style={[styles.card, active && styles.activeCard]}
          >
            <Text style={[styles.label, active && styles.activeLabel]}>
              {court}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: 12,
    marginTop: 8,
  },
  card: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#fff",
  },
  activeCard: {
    borderColor: "#0b7cff",
    backgroundColor: "#e8f0ff",
  },
  label: {
    fontSize: 14,
    color: "#333",
  },
  activeLabel: {
    color: "#0b7cff",
    fontWeight: "700",
  },
});

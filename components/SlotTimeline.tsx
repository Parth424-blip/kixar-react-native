// /components/SlotTimeline.tsx
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export type Slot = { id: string; label: string; available?: boolean };

export default function SlotTimeline({
  slots,
  selectedSlotId,
  onSelect,
}: {
  slots: Slot[];
  selectedSlotId?: string | null;
  onSelect: (id: string) => void;
}) {
  return (
    <View style={styles.row}>
      {slots.map((s) => (
        <TouchableOpacity
          key={s.id}
          onPress={() => s.available !== false && onSelect(s.id)}
          style={[
            styles.slot,
            selectedSlotId === s.id && styles.selected,
            s.available === false && styles.unavailable,
          ]}
        >
          <Text
            style={selectedSlotId === s.id ? styles.selectedText : undefined}
          >
            {s.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", flexWrap: "wrap", marginTop: 8 },
  slot: {
    borderWidth: 1,
    borderColor: "#ddd",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    margin: 6,
    minWidth: 110,
    alignItems: "center",
  },
  selected: { backgroundColor: "#e8f0ff", borderColor: "#0b7cff" },
  selectedText: { color: "#0b7cff", fontWeight: "700" },
  unavailable: { opacity: 0.4 },
});

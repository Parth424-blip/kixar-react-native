// /components/DateSelector.tsx
import React from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity } from "react-native";

function addDays(base: Date, days: number) {
  const d = new Date(base);
  d.setDate(base.getDate() + days);
  return d;
}

function formatChip(d: Date) {
  return {
    iso: d.toISOString().slice(0, 10), // yyyy-mm-dd
    labelDay: d.toLocaleDateString("en-IN", { weekday: "short" }), // Mon
    labelDate: d.getDate().toString(), // day number
  };
}

export default function DateSelector({
  selectedDate,
  onSelect,
  daysAhead = 14,
}: {
  selectedDate?: string | null;
  onSelect: (isoDate: string) => void;
  daysAhead?: number;
}) {
  const today = new Date();
  const data = Array.from({ length: daysAhead }).map((_, i) => {
    const d = addDays(today, i);
    return formatChip(d);
  });

  return (
    <FlatList
      data={data}
      horizontal
      keyExtractor={(item) => item.iso}
      showsHorizontalScrollIndicator={false}
      renderItem={({ item }) => {
        const active = selectedDate === item.iso;
        return (
          <TouchableOpacity
            onPress={() => onSelect(item.iso)}
            style={[styles.chip, active && styles.activeChip]}
          >
            <Text style={[styles.dayText, active && styles.activeText]}>
              {item.labelDay}
            </Text>
            <Text style={[styles.dateText, active && styles.activeText]}>
              {item.labelDate}
            </Text>
          </TouchableOpacity>
        );
      }}
      contentContainerStyle={{ paddingVertical: 8 }}
    />
  );
}

const styles = StyleSheet.create({
  chip: {
    borderWidth: 1,
    borderColor: "#ddd",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    marginHorizontal: 6,
    alignItems: "center",
    minWidth: 64,
  },
  activeChip: { backgroundColor: "#e8f0ff", borderColor: "#0b7cff" },
  dayText: { fontSize: 12, color: "#666" },
  dateText: { fontSize: 16, fontWeight: "700", marginTop: 4 },
  activeText: { color: "#0b7cff" },
});

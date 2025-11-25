// /components/StickyBottomBar.tsx
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function StickyBottomBar({
  price,
  onBook,
}: {
  price: number;
  onBook: () => void;
}) {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.price}>₹{price}</Text>
        <Text style={styles.perHour}>/ hour</Text>
      </View>

      <TouchableOpacity style={styles.cta} onPress={onBook}>
        <Text style={styles.ctaText}>Book Now</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    padding: 14,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderColor: "#e6e6e6",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    elevation: 6,
  },
  price: { fontSize: 18, fontWeight: "700" },
  perHour: { fontSize: 12, color: "#666" },
  cta: {
    backgroundColor: "#0b7cff",
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 8,
  },
  ctaText: { color: "#fff", fontWeight: "700" },
});

// /components/BookingCard.tsx
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Booking } from "../context/BookingContext";

export default function BookingCard({
  booking,
  onDelete,
}: {
  booking: Booking;
  onDelete?: (id: string) => void;
}) {
  return (
    <View style={styles.card}>
      <View style={{ flex: 1 }}>
        <Text style={styles.turfName}>{booking.turfName}</Text>
        <Text style={styles.meta}>Date: {formatDisplay(booking.date)}</Text>
        <Text style={styles.meta}>
          Slot: {booking.slotLabel} ({booking.period})
        </Text>
        <Text style={styles.meta}>
          Court: {booking.court} • Players: {booking.players}
        </Text>
      </View>
      <View style={{ alignItems: "flex-end" }}>
        <Text style={styles.price}>₹{booking.pricePerHour}</Text>
        {onDelete && (
          <TouchableOpacity
            onPress={() => onDelete(booking.id)}
            style={styles.deleteBtn}
          >
            <Text style={{ color: "#c00" }}>Delete</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

function formatDisplay(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

const styles = StyleSheet.create({
  card: {
    padding: 14,
    borderBottomWidth: 1,
    borderColor: "#eee",
    flexDirection: "row",
    gap: 12,
  },
  turfName: { fontWeight: "700", fontSize: 16 },
  meta: { marginTop: 4, color: "#444" },
  price: { fontWeight: "700", marginBottom: 8 },
  deleteBtn: { marginTop: 8 },
});

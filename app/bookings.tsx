// /app/bookings.tsx
import { useRouter } from "expo-router";
import React, { useContext } from "react";
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import BookingCard from "../components/BookingCard";
import { BookingContext } from "../context/BookingContext";

export default function MyBookings() {
  const { bookings, removeBooking, clearBookings } = useContext(BookingContext);
  const router = useRouter();

  if (!bookings || bookings.length === 0) {
    return (
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.empty}>
          <Text style={{ fontSize: 18, fontWeight: "700" }}>
            No bookings yet
          </Text>
          <Text style={{ marginTop: 8, color: "#555" }}>
            Your bookings will show here.
          </Text>

          <TouchableOpacity
            style={{
              marginTop: 18,
              backgroundColor: "#0b7cff",
              padding: 12,
              borderRadius: 8,
            }}
            onPress={() => router.push("/turf-details")}
          >
            <Text style={{ color: "#fff", fontWeight: "700" }}>
              Explore turfs
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <FlatList
        data={bookings}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 40 }}
        renderItem={({ item }) => (
          <BookingCard booking={item} onDelete={() => removeBooking(item.id)} />
        )}
        ListHeaderComponent={() => (
          <View style={styles.header}>
            <Text style={{ fontSize: 20, fontWeight: "800" }}>My Bookings</Text>
            <TouchableOpacity
              onPress={() => clearBookings()}
              style={{ marginLeft: 12 }}
            >
              <Text style={{ color: "#c00" }}>Clear all</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  empty: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  header: {
    padding: 16,
    borderBottomWidth: 1,
    borderColor: "#eee",
    flexDirection: "row",
    alignItems: "center",
  },
});

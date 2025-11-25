// /app/booking.tsx
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useContext, useMemo, useState } from "react";
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import CourtSelector from "../components/CourtSelector";
import DateSelector from "../components/DateSelector";
import PlayerCounter from "../components/PlayerCounter";
import SlotTimeline, { Slot } from "../components/SlotTimeline";
import { BookingContext } from "../context/BookingContext";

type Params = {
  turfId?: string;
  price?: string;
  name?: string;
};

const SLOTS_BY_PERIOD: Record<string, Slot[]> = {
  Morning: [
    { id: "m1", label: "06:00 - 07:00" },
    { id: "m2", label: "07:00 - 08:00" },
    { id: "m3", label: "08:00 - 09:00" },
  ],
  Noon: [
    { id: "n1", label: "11:00 - 12:00" },
    { id: "n2", label: "12:00 - 13:00" },
    { id: "n3", label: "13:00 - 14:00" },
  ],
  Evening: [
    { id: "e1", label: "17:00 - 18:00" },
    { id: "e2", label: "18:00 - 19:00" },
    { id: "e3", label: "19:00 - 20:00" },
  ],
  Twilight: [
    { id: "t1", label: "20:00 - 21:00" },
    { id: "t2", label: "21:00 - 22:00" },
  ],
};

export default function Booking() {
  const params = useLocalSearchParams() as Params;
  const router = useRouter();
  const { addBooking } = useContext(BookingContext);

  const turfId = params.turfId ?? "turf1";
  const turfName = params.name
    ? decodeURIComponent(params.name)
    : "GreenField Turf";
  const pricePerHour = params.price ? Number(params.price) : 1200;

  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [period, setPeriod] = useState<keyof typeof SLOTS_BY_PERIOD>("Evening");
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);
  const [court, setCourt] = useState<string>("Court A");
  const [players, setPlayers] = useState<number>(6);

  // compute slots from period
  const slots = useMemo(() => SLOTS_BY_PERIOD[period] ?? [], [period]);

  const isValid = Boolean(selectedDate && selectedSlotId);

  function handleNext() {
    if (!isValid) {
      Alert.alert(
        "Required",
        "Please select a date and a slot before proceeding."
      );
      return;
    }

    const slotLabel =
      slots.find((s) => s.id === selectedSlotId)?.label ?? selectedSlotId;

    const booking = {
      id: Date.now().toString(),
      turfId,
      turfName,
      date: selectedDate as string,
      slotLabel,
      period,
      court,
      players,
      pricePerHour,
      createdAt: Date.now(),
    };

    addBooking(booking);
    router.push("/bookings");
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 120 }}>
        <Text style={styles.title}>{turfName}</Text>

        <Text style={styles.sectionTitle}>Select date</Text>
        <DateSelector
          selectedDate={selectedDate}
          onSelect={(iso) => setSelectedDate(iso)}
        />

        <Text style={styles.sectionTitle}>Period</Text>
        <View style={{ flexDirection: "row", gap: 10 }}>
          {Object.keys(SLOTS_BY_PERIOD).map((p) => {
            const active = p === period;
            return (
              <TouchableOpacity
                key={p}
                onPress={() => {
                  setPeriod(p as any);
                  setSelectedSlotId(null); // reset slot when period changes
                }}
                style={[styles.pill, active && styles.activePill]}
              >
                <Text style={active ? styles.activePillText : undefined}>
                  {p}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={styles.sectionTitle}>Slots ({period})</Text>
        <SlotTimeline
          slots={slots}
          selectedSlotId={selectedSlotId}
          onSelect={setSelectedSlotId}
        />

        <Text style={styles.sectionTitle}>Court</Text>
        <CourtSelector selected={court} onSelect={setCourt} />

        <Text style={styles.sectionTitle}>Players</Text>
        <PlayerCounter value={players} setValue={setPlayers} min={1} max={22} />

        <View
          style={{
            marginTop: 18,
            padding: 12,
            borderWidth: 1,
            borderColor: "#eee",
            borderRadius: 8,
          }}
        >
          <Text style={{ fontWeight: "700" }}>Pricing</Text>
          <Text style={{ marginTop: 6 }}>Price per hour: ₹{pricePerHour}</Text>
          <Text style={{ marginTop: 6 }}>
            Selected slot:{" "}
            {selectedSlotId
              ? slots.find((s) => s.id === selectedSlotId)?.label ?? ""
              : "—"}
          </Text>
          <Text style={{ marginTop: 6 }}>
            Total (example): ₹{pricePerHour} (per hour)
          </Text>
        </View>

        <TouchableOpacity
          disabled={!isValid}
          onPress={handleNext}
          style={[styles.nextBtn, !isValid && { backgroundColor: "#cfcfcf" }]}
        >
          <Text style={{ color: "#fff", fontWeight: "700" }}>Next</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 20, fontWeight: "800", marginBottom: 8 },
  sectionTitle: { marginTop: 16, fontWeight: "700" },
  pill: {
    borderWidth: 1,
    borderColor: "#ddd",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginTop: 8,
  },
  activePill: { backgroundColor: "#e8f0ff", borderColor: "#0b7cff" },
  activePillText: { color: "#0b7cff", fontWeight: "700" },
  nextBtn: {
    marginTop: 22,
    backgroundColor: "#0b7cff",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
});

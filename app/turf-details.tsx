// /app/turf-details.tsx
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Image,
  Linking,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import StickyBottomBar from "../components/StickyBottomBar";
import turfsRaw from "../data/turfs.json";

type Turf = (typeof turfsRaw)[0];

const turf: Turf = (turfsRaw as any)[0];

export default function TurfDetails() {
  const router = useRouter();
  const [timingsOpen, setTimingsOpen] = useState(false);

  const handleCall = () => {
    if (turf.phone) {
      Linking.openURL(`tel:${turf.phone}`);
    }
  };

  const handleDirections = () => {
    // open Google Maps with query
    const q = encodeURIComponent(turf.address);
    Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${q}`);
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        <Image
          source={require("../assets/banner.jpg")}
          style={styles.banner}
          resizeMode="cover"
        />
        <View style={styles.content}>
          <Text style={styles.name}>{turf.name}</Text>
          <Text style={styles.sub}>{turf.address}</Text>
          <View style={styles.row}>
            <TouchableOpacity
              style={styles.roundBtn}
              onPress={handleDirections}
            >
              <Text style={{ color: "#0b7cff", fontWeight: "700" }}>
                Get Directions
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.roundBtn} onPress={handleCall}>
              <Text style={{ color: "#0b7cff", fontWeight: "700" }}>Call</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.sectionTitle}>About</Text>
          <Text style={styles.paragraph}>{turf.about}</Text>

          <View style={{ marginTop: 12 }}>
            <TouchableOpacity onPress={() => setTimingsOpen((s) => !s)}>
              <Text style={[styles.sectionTitle, { marginBottom: 6 }]}>
                Timings
              </Text>
            </TouchableOpacity>
            {timingsOpen ? (
              <View style={styles.timingsBox}>
                {Object.entries(turf.timings).map(([day, time]) => (
                  <View key={day} style={styles.timingRow}>
                    <Text style={{ width: 70 }}>{day}</Text>
                    <Text>{time}</Text>
                  </View>
                ))}
              </View>
            ) : (
              <Text style={styles.paragraph}>
                {Object.values(turf.timings)[0]}
              </Text>
            )}
          </View>

          <Text style={styles.sectionTitle}>Amenities</Text>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
            {turf.amenities.map((a: string) => (
              <View key={a} style={styles.amenity}>
                <Text>{a}</Text>
              </View>
            ))}
          </View>

          <Text style={styles.sectionTitle}>Sports</Text>
          <View style={{ flexDirection: "row", gap: 8 }}>
            {turf.sports.map((s: string) => (
              <View key={s} style={styles.amenity}>
                <Text>{s}</Text>
              </View>
            ))}
          </View>

          <Text style={styles.sectionTitle}>Offers</Text>
          {turf.offers.map((o: string) => (
            <Text key={o} style={styles.paragraph}>
              • {o}
            </Text>
          ))}

          <Text style={styles.sectionTitle}>Reviews</Text>
          {turf.reviews.map((r: any) => (
            <View key={r.id} style={{ marginBottom: 8 }}>
              <Text style={{ fontWeight: "700" }}>
                {r.name} • {r.rating}★
              </Text>
              <Text style={{ color: "#333" }}>{r.text}</Text>
            </View>
          ))}

          <Text style={[styles.sectionTitle, { marginTop: 12 }]}>
            Map preview
          </Text>
          <TouchableOpacity onPress={() => handleDirections()}>
            <Image
              source={require("../assets/map-preview.jpg")}
              style={styles.mapImage}
              resizeMode="cover"
            />
          </TouchableOpacity>
        </View>
      </ScrollView>

      <StickyBottomBar
        price={turf.pricePerHour}
        onBook={() => {
          // route to booking with query params
          router.push(
            `/booking?turfId=${turf.id}&price=${
              turf.pricePerHour
            }&name=${encodeURIComponent(turf.name)}`
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  banner: { width: "100%", height: 220 },
  content: { padding: 16 },
  name: { fontSize: 22, fontWeight: "800" },
  sub: { color: "#666", marginTop: 4 },
  row: { flexDirection: "row", gap: 12, marginTop: 12 },
  roundBtn: {
    borderWidth: 1,
    borderColor: "#e6e6e6",
    padding: 10,
    borderRadius: 8,
  },
  sectionTitle: { marginTop: 14, fontWeight: "700", fontSize: 16 },
  paragraph: { marginTop: 6, color: "#333" },
  timingsBox: {
    marginTop: 8,
    padding: 10,
    borderWidth: 1,
    borderColor: "#eee",
    borderRadius: 8,
  },
  timingRow: { flexDirection: "row", marginVertical: 4 },
  amenity: {
    borderWidth: 1,
    borderColor: "#eee",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    marginRight: 8,
    marginBottom: 8,
  },
  mapImage: { width: "100%", height: 180, borderRadius: 8, marginTop: 8 },
});

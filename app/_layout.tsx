// /app/layout.tsx
import { Slot } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React from "react";
import { View } from "react-native";
import { BookingProvider } from "../context/BookingContext";

export default function RootLayout() {
  return (
    <BookingProvider>
      {/* Force light mode */}
      <View style={{ flex: 1, backgroundColor: "#ffffff" }}>
        <StatusBar style="dark" />
        <Slot />
      </View>
    </BookingProvider>
  );
}

// /context/BookingContext.tsx
import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, ReactNode, useEffect, useState } from "react";

export type Booking = {
  id: string;
  turfId: string;
  turfName: string;
  date: string; // ISO date string (yyyy-mm-dd)
  slotLabel: string;
  period: string;
  court: string;
  players: number;
  pricePerHour: number;
  createdAt: number;
};

type BookingContextValue = {
  bookings: Booking[];
  addBooking: (b: Booking) => void;
  removeBooking: (id: string) => void;
  clearBookings: () => void;
};

export const BookingContext = createContext<BookingContextValue>({
  bookings: [],
  addBooking: () => {},
  removeBooking: () => {},
  clearBookings: () => {},
});

export const BookingProvider = ({ children }: { children: ReactNode }) => {
  const [bookings, setBookings] = useState<Booking[]>([]);

  const STORAGE_KEY = "@kixar_bookings_v1";

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          setBookings(JSON.parse(raw));
        }
      } catch (err) {
        console.warn("Failed to load bookings:", err);
      }
    })();
  }, []);

  useEffect(() => {
    (async () => {
      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
      } catch (err) {
        console.warn("Failed to save bookings:", err);
      }
    })();
  }, [bookings]);

  const addBooking = (b: Booking) => {
    setBookings((prev) => [b, ...prev]);
  };

  const removeBooking = (id: string) => {
    setBookings((prev) => prev.filter((p) => p.id !== id));
  };

  const clearBookings = () => setBookings([]);

  return (
    <BookingContext.Provider
      value={{ bookings, addBooking, removeBooking, clearBookings }}
    >
      {children}
    </BookingContext.Provider>
  );
};

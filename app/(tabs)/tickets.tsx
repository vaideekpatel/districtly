import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect, useRouter } from "expo-router";
import { THEME } from "../../constants/theme";
import { useAuth } from "../../lib/AuthContext";
import { supabase } from "../../lib/supabase";
import { BookingWithDetails } from "../../constants/Types";
import BookingCard from "../../components/BookingCard";
import { Ionicons } from "@expo/vector-icons";

export default function TicketsScreen() {
  const { session } = useAuth();
  const [bookings, setBookings] = useState<BookingWithDetails[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const fetchBookings = async () => {
    if (!session) return;
    setLoading(true);
    const { data, error } = await supabase
      .from("bookings")
      .select(
        `
        id,
        booking_time,
        seats,
        total_price,
        showtimes (
          id,
          show_time,
          movies (
            id,
            title,
            poster_url
          )
        )
      `
      )
      .eq("user_id", session.user.id)
      .order("booking_time", { ascending: false });

    if (error) {
      console.error("Error fetching bookings:", error.message);
    } else {
      setBookings(data as unknown as BookingWithDetails[]);
    }
    setLoading(false);
  };

  useFocusEffect(
    useCallback(() => {
      fetchBookings();
    }, [session])
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.centerContainer}>
        <ActivityIndicator size="large" color={THEME.colors.primary} />
      </SafeAreaView>
    );
  }

  // --- Empty State UI ---
  if (bookings.length === 0) {
    return (
      <SafeAreaView style={styles.centerContainer}>
        <Ionicons name="ticket-outline" size={80} color={THEME.colors.grey} />
        <Text style={styles.emptyTitle}>No Tickets Yet</Text>
        <Text style={styles.emptySubtitle}>
          Your booked tickets will appear here.
        </Text>
        <TouchableOpacity
          style={styles.browseButton}
          onPress={() => router.push("/")}
        >
          <Text style={styles.browseButtonText}>Browse Movies</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }
  // --- End of Empty State UI ---

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.headerTitle}>My Tickets</Text>
      <FlatList
        data={bookings}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <BookingCard booking={item} />}
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background,
  },
  centerContainer: {
    flex: 1,
    backgroundColor: THEME.colors.background,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  headerTitle: {
    color: THEME.colors.text,
    fontSize: 28,
    fontWeight: "bold",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: THEME.colors.text,
    marginTop: 20,
  },
  emptySubtitle: {
    fontSize: 16,
    color: THEME.colors.grey,
    marginTop: 10,
    textAlign: "center",
  },
  browseButton: {
    backgroundColor: THEME.colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
    marginTop: 30,
  },
  browseButtonText: {
    color: THEME.colors.background,
    fontSize: 16,
    fontWeight: "bold",
  },
});

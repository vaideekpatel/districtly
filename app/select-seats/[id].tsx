import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { THEME } from "../../constants/theme";
import { Showtime, Movie, Booking } from "../../constants/Types";
import { supabase } from "../../lib/supabase";
import { useAuth } from "../../lib/AuthContext";

const SEAT_LAYOUT = {
  rows: 10,
  cols: 8,
  gap: 10,
  price: 150.0,
};

type ShowtimeWithMovie = Showtime & {
  movies: Movie;
};

export default function SeatSelectionScreen() {
  const { id: showtimeIdParam } = useLocalSearchParams();
  const showtimeId = Array.isArray(showtimeIdParam)
    ? showtimeIdParam[0]
    : showtimeIdParam;
  const [showtime, setShowtime] = useState<ShowtimeWithMovie | null>(null);
  const [bookedSeats, setBookedSeats] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const router = useRouter();
  const { session } = useAuth();

  useEffect(() => {
    const fetchShowtimeAndBookings = async () => {
      if (!showtimeId) return;

      setLoading(true);
      // Fetch showtime details and bookings in parallel
      const { data: showtimeData, error: showtimeError } = await supabase
        .from("showtimes")
        .select("*, movies(*)")
        .eq("id", showtimeId)
        .single();

      const { data: bookingsData, error: bookingsError } = await supabase
        .from("bookings")
        .select("seats")
        .eq("showtime_id", showtimeId);

      if (showtimeError || bookingsError) {
        setError(
          showtimeError?.message ||
            bookingsError?.message ||
            "Failed to fetch data."
        );
      } else {
        setShowtime(showtimeData as ShowtimeWithMovie);
        // Flatten the array of seat arrays into a single array of booked seats
        const allBookedSeats = bookingsData.flatMap((booking) => booking.seats);
        setBookedSeats(allBookedSeats);
      }
      setLoading(false);
    };

    fetchShowtimeAndBookings();
  }, [showtimeId]);

  const handleSeatPress = (seatId: string) => {
    // Prevent interaction with already booked seats
    if (bookedSeats.includes(seatId)) return;

    setSelectedSeats((prev) =>
      prev.includes(seatId)
        ? prev.filter((s) => s !== seatId)
        : [...prev, seatId]
    );
  };

  const handleBooking = async () => {
    if (selectedSeats.length === 0) {
      Alert.alert("No Seats Selected", "Please select at least one seat.");
      return;
    }
    if (!session) {
      Alert.alert("Not Logged In", "Please log in to book tickets.");
      router.push("/login");
      return;
    }

    setBookingLoading(true);
    const totalPrice = selectedSeats.length * SEAT_LAYOUT.price;
    const { error } = await supabase.from("bookings").insert({
      user_id: session.user.id,
      showtime_id: showtimeId as string,
      seats: selectedSeats,
      total_price: totalPrice,
    });

    setBookingLoading(false);

    if (error) {
      Alert.alert("Booking Error", error.message);
    } else {
      Alert.alert(
        "Success!",
        `You have booked ${selectedSeats.length} seat(s).\nCheck your tickets in the Tickets tab.`,
        [{ text: "OK", onPress: () => router.replace("/(tabs)/tickets") }]
      );
    }
  };

  const renderSeats = () => {
    const seats = [];
    for (let row = 0; row < SEAT_LAYOUT.rows; row++) {
      const rowSeats = [];
      for (let col = 0; col < SEAT_LAYOUT.cols; col++) {
        if (col === SEAT_LAYOUT.cols / 2) {
          rowSeats.push(
            <View
              key={`gap-${row}-${col}`}
              style={{ width: SEAT_LAYOUT.gap * 2 }}
            />
          );
        }
        const seatId = `${String.fromCharCode(65 + row)}${col + 1}`;
        const isSelected = selectedSeats.includes(seatId);
        const isBooked = bookedSeats.includes(seatId); // Check if seat is booked

        rowSeats.push(
          <TouchableOpacity
            key={seatId}
            style={[
              styles.seat,
              isBooked && styles.seatBooked, // Add booked style
              isSelected && styles.seatSelected,
            ]}
            onPress={() => handleSeatPress(seatId)}
            disabled={isBooked} // Disable booked seats
          >
            <Text style={styles.seatText}>{col + 1}</Text>
          </TouchableOpacity>
        );
      }
      seats.push(
        <View key={`row-${row}`} style={styles.seatRow}>
          {rowSeats}
        </View>
      );
    }
    return seats;
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.containerCenter}>
        <ActivityIndicator size="large" color={THEME.colors.primary} />
      </SafeAreaView>
    );
  }

  if (error || !showtime) {
    return (
      <SafeAreaView style={styles.containerCenter}>
        <Text style={styles.errorText}>{error || "Showtime not found."}</Text>
      </SafeAreaView>
    );
  }

  const totalPrice = selectedSeats.length * SEAT_LAYOUT.price;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Ionicons name="chevron-back" size={28} color={THEME.colors.text} />
        </TouchableOpacity>
        <View style={styles.headerTextContainer}>
          <Text style={styles.movieTitle} numberOfLines={1}>
            {showtime.movies.title}
          </Text>
          <Text style={styles.showtimeInfo}>
            {new Date(showtime.show_time).toLocaleDateString()} -{" "}
            {new Date(showtime.show_time).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </Text>
        </View>
        <View style={{ width: 38 }} />
        {/* Spacer */}
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.screenContainer}>
          <View style={styles.screenShape} />
          <Text style={styles.screenText}>SCREEN</Text>
        </View>
        {renderSeats()}
      </ScrollView>

      <View style={styles.bookingSummary}>
        <View>
          <Text style={styles.summaryText}>{selectedSeats.length} Seat(s)</Text>
          <Text style={styles.totalPrice}>₹{totalPrice.toFixed(2)}</Text>
        </View>
        <TouchableOpacity
          style={[
            styles.bookButton,
            (bookingLoading || selectedSeats.length === 0) &&
              styles.disabledButton,
          ]}
          onPress={handleBooking}
          disabled={bookingLoading || selectedSeats.length === 0}
        >
          <Text style={styles.bookButtonText}>
            {bookingLoading ? "Booking..." : "Book Now"}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background,
  },
  containerCenter: {
    flex: 1,
    backgroundColor: THEME.colors.background,
    justifyContent: "center",
    alignItems: "center",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  backButton: {
    padding: 5,
  },
  headerTextContainer: {
    flex: 1,
    alignItems: "center",
    marginHorizontal: 10,
  },
  movieTitle: {
    color: THEME.colors.text,
    fontSize: 20,
    fontWeight: "bold",
  },
  showtimeInfo: {
    color: THEME.colors.grey,
    fontSize: 14,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  screenContainer: {
    alignItems: "center",
    marginVertical: 20,
  },
  screenShape: {
    width: "80%",
    height: 10,
    backgroundColor: THEME.colors.grey,
    borderRadius: 5,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    opacity: 0.5,
  },
  screenText: {
    color: THEME.colors.grey,
    marginTop: 5,
    letterSpacing: 2,
  },
  seatRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: SEAT_LAYOUT.gap,
  },
  seat: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: THEME.colors.card,
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: SEAT_LAYOUT.gap / 2,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  seatSelected: {
    backgroundColor: THEME.colors.primary,
    borderColor: THEME.colors.primary,
  },
  seatBooked: {
    backgroundColor: THEME.colors.border,
    opacity: 0.6,
  },
  seatText: {
    fontSize: 12,
    color: THEME.colors.grey,
  },
  bookingSummary: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: THEME.colors.border,
  },
  summaryText: {
    color: THEME.colors.grey,
    fontSize: 16,
  },
  totalPrice: {
    color: THEME.colors.text,
    fontSize: 22,
    fontWeight: "bold",
  },
  bookButton: {
    backgroundColor: THEME.colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 10,
  },
  bookButtonText: {
    color: THEME.colors.background,
    fontSize: 18,
    fontWeight: "bold",
  },
  disabledButton: {
    backgroundColor: THEME.colors.grey,
    opacity: 0.6,
  },
  errorText: {
    color: THEME.colors.notification,
    textAlign: "center",
  },
});

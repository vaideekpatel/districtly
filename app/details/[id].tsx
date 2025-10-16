import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  Pressable,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { THEME } from "@/constants/theme";
import { Movie, Showtime } from "@/constants/Types";
import { supabase } from "@/lib/supabase";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";
import ShowtimeList from "@/components/showtimeList";

export default function DetailsScreen() {
  const { id } = useLocalSearchParams();
  const movieId = Array.isArray(id) ? id[0] : id;
  const router = useRouter();

  const [movie, setMovie] = useState<Movie | null>(null);
  const [showtimes, setShowtimes] = useState<Showtime[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!movieId) return;

    const fetchDetails = async () => {
      setLoading(true);
      setError(null);
      try {
        // Fetch movie details
        const { data: movieData, error: movieError } = await supabase
          .from("movies")
          .select("*")
          .eq("id", movieId)
          .single();

        if (movieError) throw movieError;
        setMovie(movieData);

        // Fetch showtimes for that movie
        const { data: showtimesData, error: showtimesError } = await supabase
          .from("showtimes")
          .select("*")
          .eq("movie_id", movieId)
          .order("show_time", { ascending: true });

        if (showtimesError) throw showtimesError;
        setShowtimes(showtimesData || []);
      } catch (err: any) {
        setError(err.message);
        console.error("Fetch Details Error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [movieId]);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={THEME.colors.primary} />
      </View>
    );
  }

  if (error || !movie) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{error || "Movie not found."}</Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.errorLink}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={["bottom", "left", "right"]}>
      <StatusBar style="light" />
      <ScrollView>
        <View style={styles.detailsHeader}>
          <Image
            source={{
              uri:
                movie.poster_url ||
                "https://placehold.co/400x600?text=No+Image",
            }}
            style={styles.detailsPoster}
          />
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="chevron-back" size={30} color={THEME.colors.text} />
          </Pressable>
        </View>

        <View style={styles.detailsContent}>
          <Text style={styles.detailsTitle}>{movie.title}</Text>
          <View style={styles.genreContainer}>
            {movie.genres?.map((genre) => (
              <View key={genre} style={styles.genreTag}>
                <Text style={styles.genreText}>{genre}</Text>
              </View>
            ))}
          </View>
          <Text style={styles.synopsisTitle}>Synopsis</Text>
          <Text style={styles.synopsisText}>
            {movie.synopsis ?? "Synopsis not available."}
          </Text>
        </View>

        {/* Add the ShowtimeList component here */}
        {!movie.is_coming_soon && <ShowtimeList showtimes={showtimes} />}
      </ScrollView>

      {!movie.is_coming_soon && (
        <View style={styles.bookingButtonContainer}>
          <TouchableOpacity style={styles.bookingButton} disabled={true}>
            <Text style={styles.bookingButtonText}>Select a Showtime</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: THEME.colors.background,
    padding: 20,
  },
  errorText: {
    color: THEME.colors.text,
    fontSize: 18,
    textAlign: "center",
  },
  errorLink: {
    color: THEME.colors.primary,
    fontSize: 16,
    marginTop: 15,
  },
  safeArea: {
    flex: 1,
    backgroundColor: THEME.colors.background,
  },
  detailsHeader: {
    position: "relative",
  },
  detailsPoster: {
    width: "100%",
    height: 400,
    resizeMode: "cover",
  },
  backButton: {
    position: "absolute",
    top: 50, // Adjusted for SafeAreaView
    left: 20,
    backgroundColor: "rgba(0,0,0,0.5)",
    borderRadius: 20,
    padding: 5,
  },
  detailsContent: {
    padding: 20,
  },
  detailsTitle: {
    color: THEME.colors.text,
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
  },
  genreContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 20,
  },
  genreTag: {
    backgroundColor: THEME.colors.lightGrey,
    borderRadius: 15,
    paddingVertical: 5,
    paddingHorizontal: 12,
    marginRight: 10,
    marginBottom: 10,
  },
  genreText: {
    color: THEME.colors.grey,
    fontSize: 12,
  },
  synopsisTitle: {
    color: THEME.colors.text,
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },
  synopsisText: {
    color: THEME.colors.grey,
    fontSize: 16,
    lineHeight: 24,
  },
  bookingButtonContainer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: THEME.colors.border,
    backgroundColor: THEME.colors.background,
  },
  bookingButton: {
    backgroundColor: THEME.colors.primary,
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  bookingButtonText: {
    color: THEME.colors.background,
    fontSize: 18,
    fontWeight: "bold",
  },
});

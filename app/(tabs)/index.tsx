import React, { useState, useEffect, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  ActivityIndicator,
  TextInput,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { THEME } from "../../constants/theme";
import { Movie } from "../../constants/Types";
import MovieList from "../../components/MovieList";
import { supabase } from "../../lib/supabase";
import { useFocusEffect } from "expo-router";

export default function HomeScreen() {
  const [nowShowing, setNowShowing] = useState<Movie[]>([]);
  const [comingSoon, setComingSoon] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Movie[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  // --- Search Logic with Debounce ---
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchQuery.length > 2) {
        handleSearch(searchQuery);
      } else {
        setSearchResults([]);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleSearch = async (query: string) => {
    setIsSearching(true);
    setSearchResults([]);

    const { data, error } = await supabase
      .from("movies")
      .select("*")
      .ilike("title", `%${query}%`);

    if (error) {
      console.error("Search error:", error.message);
    } else {
      setSearchResults(data || []);
    }
    setIsSearching(false);
  };

  const fetchMovies = async () => {
    setLoading(true);
    setError(null);

    const [nowShowingResponse, comingSoonResponse] = await Promise.all([
      supabase.from("movies").select("*").eq("is_coming_soon", false),
      supabase.from("movies").select("*").eq("is_coming_soon", true),
    ]);

    if (nowShowingResponse.error || comingSoonResponse.error) {
      setError(
        nowShowingResponse.error?.message ||
          comingSoonResponse.error?.message ||
          "Could not fetch movies."
      );
    } else {
      setNowShowing(nowShowingResponse.data);
      setComingSoon(comingSoonResponse.data);
    }

    setLoading(false);
  };

  useFocusEffect(
    useCallback(() => {
      if (!searchQuery) {
        // Only fetch all movies if not searching
        fetchMovies();
      }
    }, [searchQuery])
  );

  const renderContent = () => {
    if (loading) {
      return (
        <View style={styles.containerCenter}>
          <ActivityIndicator size="large" color={THEME.colors.primary} />
        </View>
      );
    }

    if (error) {
      return (
        <View style={styles.containerCenter}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      );
    }

    if (searchQuery.length > 0) {
      if (isSearching) {
        return (
          <ActivityIndicator
            style={{ marginTop: 20 }}
            size="large"
            color={THEME.colors.primary}
          />
        );
      }
      if (searchResults.length > 0) {
        return <MovieList title="Search Results" movies={searchResults} />;
      }
      if (searchQuery.length > 2 && !isSearching) {
        return (
          <Text style={styles.noResultsText}>
            No movies found for &quot;{searchQuery}&quot;
          </Text>
        );
      }
      return null;
    }

    return (
      <>
        <MovieList title="Now Showing" movies={nowShowing} />
        <MovieList title="Coming Soon" movies={comingSoon} isComingSoon />
      </>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Districtly</Text>
        <Ionicons
          name="notifications-outline"
          size={24}
          color={THEME.colors.text}
        />
      </View>

      <View style={styles.searchContainer}>
        <Ionicons
          name="search"
          size={20}
          color={THEME.colors.grey}
          style={styles.searchIcon}
        />
        <TextInput
          style={styles.searchInput}
          placeholder="Search for movies..."
          placeholderTextColor={THEME.colors.grey}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <ScrollView>{renderContent()}</ScrollView>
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
    padding: 20,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerTitle: {
    color: THEME.colors.primary,
    fontSize: 28,
    fontWeight: "bold",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: THEME.colors.card,
    borderRadius: 10,
    marginHorizontal: 20,
    marginVertical: 15,
    paddingHorizontal: 15,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    color: THEME.colors.text,
    fontSize: 16,
    paddingVertical: 12,
  },
  errorText: {
    color: THEME.colors.notification,
    textAlign: "center",
  },
  noResultsText: {
    color: THEME.colors.grey,
    textAlign: "center",
    marginTop: 20,
    fontSize: 16,
  },
});

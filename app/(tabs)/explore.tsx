import React from "react";
import { StyleSheet, Text, View, SafeAreaView, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { THEME } from "@/constants/theme";
import { MOCK_DATA } from "../../constants/MockData";
import MovieList from "../../components/MovieList";

export default function HomeScreen() {
  const { nowShowing, comingSoon } = MOCK_DATA;
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Districtly</Text>
          <View style={{ flexDirection: "row", gap: 16 }}>
            <Ionicons
              name="search-outline"
              size={24}
              color={THEME.colors.text}
            />
            <Ionicons
              name="notifications-outline"
              size={24}
              color={THEME.colors.text}
            />
          </View>
        </View>

        <View style={styles.locationContainer}>
          <Ionicons name="location-sharp" size={16} color={THEME.colors.grey} />
          <Text style={styles.locationText}>Gandhinagar, Gujarat</Text>
        </View>

        <MovieList title="Now Showing" movies={nowShowing} />
        <MovieList
          title="Coming Soon"
          movies={comingSoon}
          isComingSoon={true}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: THEME.colors.background,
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
  locationContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  locationText: {
    color: THEME.colors.grey,
    marginLeft: 5,
    fontSize: 14,
  },
});

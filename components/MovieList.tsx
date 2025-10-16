import React from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { Link } from "expo-router";
import MovieCard from "./MovieCard";
import { THEME } from "../constants/theme";
import { Movie } from "../constants/Types";

interface MovieListProps {
  title: string;
  movies: Movie[];
  isComingSoon?: boolean;
}

const MovieList: React.FC<MovieListProps> = ({
  title,
  movies,
  isComingSoon = false,
}) => {
  return (
    <View style={styles.listContainer}>
      <Text style={styles.listTitle}>{title}</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 10 }}
      >
        {movies.map((movie) => (
          <Link
            key={movie.id}
            href={{
              pathname: "/details/[id]",
              params: { id: movie.id },
            }}
            asChild
          >
            <MovieCard
              movie={movie}
              isComingSoon={isComingSoon}
              onPress={() => {}}
            />
          </Link>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  listContainer: {
    marginBottom: 30,
  },
  listTitle: {
    color: THEME.colors.text,
    fontSize: 22,
    fontWeight: "bold",
    marginLeft: 20,
    marginBottom: 15,
  }
});

export default MovieList;

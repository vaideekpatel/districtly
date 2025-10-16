import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { THEME } from '@/constants/theme';
import { Movie } from '../constants/Types';

interface MovieCardProps {
  movie: Movie;
  onPress: () => void;
  isComingSoon?: boolean;
}

const MovieCard = ({ movie, isComingSoon = false, onPress }: MovieCardProps) => (
  <TouchableOpacity style={styles.cardContainer} onPress={onPress}>
    <Image source={{ uri: movie.posterUrl }} style={styles.cardImage} />
    <View style={styles.cardContent}>
      <Text style={styles.cardTitle} numberOfLines={1}>{movie.title}</Text>
      {!isComingSoon ? (
        <View style={styles.ratingContainer}>
          <Ionicons name="star" color="#FFD700" size={16} />
          <Text style={styles.cardRating}>{movie.rating}</Text>
        </View>
      ) : (
        <Text style={styles.cardReleaseDate}>{movie.releaseDate}</Text>
      )}
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  cardContainer: {
    width: 150,
    marginHorizontal: 10,
    backgroundColor: THEME.colors.card,
    borderRadius: 12,
    overflow: 'hidden',
  },
  cardImage: {
    width: '100%',
    height: 225,
  },
  cardContent: {
    padding: 10,
  },
  cardTitle: {
    color: THEME.colors.text,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 5,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardRating: {
    color: THEME.colors.grey,
    fontSize: 14,
    marginLeft: 5,
  },
  cardReleaseDate: {
    color: THEME.colors.primary,
    fontSize: 14,
    fontWeight: 'bold',
  }
});

export default MovieCard;

import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { THEME } from '../constants/theme';
import { BookingWithDetails } from '../constants/Types';

interface BookingCardProps {
  booking: BookingWithDetails;
}

const BookingCard = ({ booking }: BookingCardProps) => {
  const { showtimes } = booking;
  const { movies } = showtimes;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  };

  return (
    <View style={styles.cardContainer}>
      <Image source={{ uri: movies.poster_url }} style={styles.posterImage} />
      <View style={styles.detailsContainer}>
        <Text style={styles.movieTitle}>{movies.title}</Text>
        <Text style={styles.showtimeText}>{formatDate(showtimes.show_time)}</Text>
        <Text style={styles.showtimeText}>{formatTime(showtimes.show_time)}</Text>
        <View style={styles.seatsContainer}>
          <Text style={styles.seatsLabel}>Seats:</Text>
          <Text style={styles.seatsValue}>{booking.seats.join(', ')}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: THEME.colors.card,
    borderRadius: 12,
    flexDirection: 'row',
    overflow: 'hidden',
    marginBottom: 20,
  },
  posterImage: {
    width: 100,
    height: 150,
  },
  detailsContainer: {
    flex: 1,
    padding: 15,
  },
  movieTitle: {
    color: THEME.colors.text,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  showtimeText: {
    color: THEME.colors.grey,
    fontSize: 14,
    marginBottom: 4,
  },
  seatsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  seatsLabel: {
    color: THEME.colors.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  seatsValue: {
    color: THEME.colors.text,
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});

export default BookingCard;


import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Showtime } from '../constants/Types'; // Corrected path
import { THEME } from '../constants/theme'; // Corrected path
import { useRouter } from 'expo-router';

interface ShowtimeListProps {
  showtimes: Showtime[];
}

const ShowtimeList = ({ showtimes }: ShowtimeListProps) => {
  const router = useRouter();

  const handlePressShowtime = (showtimeId: string) => {
    // Corrected the navigation method to be type-safe
    router.push({
      pathname: '/select-seats/[id]',
      params: { id: showtimeId },
    });
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
  };

  // Group showtimes by date
  const groupedShowtimes = showtimes.reduce((acc, showtime) => {
    const date = formatDate(showtime.show_time);
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(showtime);
    return acc;
  }, {} as Record<string, Showtime[]>);


  return (
    <View style={styles.container}>
      <Text style={styles.title}>Showtimes</Text>
      {Object.keys(groupedShowtimes).map((date) => (
        <View key={date} style={styles.dateGroup}>
          <Text style={styles.dateHeaderText}>{date}</Text>
          <View style={styles.timeContainer}>
            {groupedShowtimes[date].map((showtime) => (
              <TouchableOpacity
                key={showtime.id}
                style={styles.timeChip}
                onPress={() => handlePressShowtime(showtime.id)}
              >
                <Text style={styles.timeText}>{formatTime(showtime.show_time)}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    marginTop: 20,
  },
  title: {
    color: THEME.colors.text,
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  dateGroup: {
    marginBottom: 20,
  },
  dateHeaderText: {
    color: THEME.colors.primary,
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.border,
    paddingBottom: 5,
  },
  timeContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  timeChip: {
    backgroundColor: THEME.colors.card,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  timeText: {
    color: THEME.colors.text,
    fontSize: 14,
    fontWeight: '500',
  },
});

export default ShowtimeList;


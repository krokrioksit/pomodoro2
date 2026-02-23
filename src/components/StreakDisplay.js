import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function StreakDisplay({ currentStreak, longestStreak, totalDays }) {
  return (
    <View style={styles.container}>
      <View style={styles.mainStreak}>
        <Text style={styles.fireEmoji}>🔥</Text>
        <View>
          <Text style={styles.streakNumber}>{currentStreak}</Text>
          <Text style={styles.streakLabel}>Günlük Seri</Text>
        </View>
      </View>
      
      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{longestStreak}</Text>
          <Text style={styles.statLabel}>En Uzun</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{totalDays}</Text>
          <Text style={styles.statLabel}>Toplam Gün</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#16213e',
    padding: 20,
    borderRadius: 15,
    marginVertical: 15,
  },
  mainStreak: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  fireEmoji: {
    fontSize: 48,
    marginRight: 15,
  },
  streakNumber: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#e94560',
  },
  streakLabel: {
    fontSize: 14,
    color: '#aaa',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#1a1a2e',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  statLabel: {
    fontSize: 12,
    color: '#888',
    marginTop: 3,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#1a1a2e',
  },
});

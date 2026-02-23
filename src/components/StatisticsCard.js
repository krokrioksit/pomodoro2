import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import storageService from '../services/storageService';

export default function StatisticsCard({ completedPomodoros, totalMinutes, streak }) {
  const [displayTime, setDisplayTime] = useState(totalMinutes);
  const [timeLabel, setTimeLabel] = useState('dakika');

  useEffect(() => {
    loadTimeFormat();
  }, [totalMinutes]); // totalMinutes değiştiğinde yeniden yükle

  const loadTimeFormat = async () => {
    const timeFormat = await storageService.getTimeFormat();
    const convertedTime = storageService.convertTime(totalMinutes, timeFormat);
    setDisplayTime(convertedTime);
    setTimeLabel(storageService.getTimeLabel(timeFormat));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>İstatistikler</Text>
      
      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{completedPomodoros}</Text>
          <Text style={styles.statLabel}>Tamamlanan</Text>
        </View>
        
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{displayTime}</Text>
          <Text style={styles.statLabel}>{timeLabel}</Text>
        </View>
        
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{streak}</Text>
          <Text style={styles.statLabel}>Seri</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#16213e',
    padding: 20,
    borderRadius: 10,
    marginVertical: 15,
  },
  title: {
    fontSize: 18,
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 32,
    color: '#e94560',
    fontWeight: 'bold',
  },
  statLabel: {
    fontSize: 14,
    color: '#aaa',
    marginTop: 5,
  },
});

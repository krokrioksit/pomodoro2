import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import rankingService from '../services/rankingService';
import authService from '../services/authService';

export default function GroupRankingScreen({ route }) {
  const { groupId } = route.params;
  const [rankings, setRankings] = useState([]);

  useEffect(() => {
    loadRankings();
  }, []);

  const loadRankings = async () => {
    const groupRankings = await rankingService.getGroupRanking(groupId);
    
    const usersWithDetails = await Promise.all(
      groupRankings.map(async (rank) => {
        const allUsers = await authService.getAllUsers();
        const user = allUsers.find(u => u.id === rank.userId);
        const stats = await rankingService.getUserStats(rank.userId);
        return {
          ...rank,
          username: user?.username || 'Bilinmeyen',
          badges: stats.badges
        };
      })
    );

    setRankings(usersWithDetails);
  };

  const getMedalEmoji = (position) => {
    if (position === 1) return '🏆';
    if (position === 2) return '🥈';
    if (position === 3) return '🥉';
    return `${position}.`;
  };

  const getBadgeName = (position) => {
    if (position === 1) return 'Aziz Sancar';
    if (position === 2) return 'Oktay Sinanoğlu';
    if (position === 3) return 'Daron Acemoğlu';
    return null;
  };

  const renderRanking = ({ item, index }) => {
    const position = index + 1;
    const badgeName = getBadgeName(position);

    return (
      <View style={[
        styles.rankCard,
        position <= 3 && styles.topThreeCard
      ]}>
        <View style={styles.rankLeft}>
          <Text style={styles.rankPosition}>{getMedalEmoji(position)}</Text>
          <View>
            <Text style={styles.rankUsername}>{item.username}</Text>
            {badgeName && (
              <Text style={styles.badgeLabel}>🎖️ {badgeName}</Text>
            )}
          </View>
        </View>
        <Text style={styles.rankScore}>{item.score} puan</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bu Hafta Sıralaması</Text>
      <Text style={styles.subtitle}>İlk 3'e giren ödül kazanır!</Text>

      <View style={styles.prizesContainer}>
        <View style={styles.prizeCard}>
          <Text style={styles.prizeEmoji}>🏆</Text>
          <Text style={styles.prizeName}>Aziz Sancar</Text>
        </View>
        <View style={styles.prizeCard}>
          <Text style={styles.prizeEmoji}>🥈</Text>
          <Text style={styles.prizeName}>Oktay Sinanoğlu</Text>
        </View>
        <View style={styles.prizeCard}>
          <Text style={styles.prizeEmoji}>🥉</Text>
          <Text style={styles.prizeName}>Daron Acemoğlu</Text>
        </View>
      </View>

      {rankings.length > 0 ? (
        <FlatList
          data={rankings}
          renderItem={renderRanking}
          keyExtractor={(item, index) => index.toString()}
          style={styles.list}
        />
      ) : (
        <Text style={styles.emptyText}>Henüz sıralama yok</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: '#e94560',
    textAlign: 'center',
    marginBottom: 20,
  },
  prizesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  prizeCard: {
    alignItems: 'center',
  },
  prizeEmoji: {
    fontSize: 32,
    marginBottom: 5,
  },
  prizeName: {
    fontSize: 10,
    color: '#fff',
    textAlign: 'center',
  },
  list: {
    flex: 1,
  },
  rankCard: {
    backgroundColor: '#16213e',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  topThreeCard: {
    borderWidth: 2,
    borderColor: '#e94560',
  },
  rankLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rankPosition: {
    fontSize: 24,
    marginRight: 15,
    minWidth: 40,
  },
  rankUsername: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  badgeLabel: {
    fontSize: 12,
    color: '#e94560',
    marginTop: 3,
  },
  rankScore: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#e94560',
  },
  emptyText: {
    color: '#888',
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
  },
});

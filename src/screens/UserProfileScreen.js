import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import authService from '../services/authService';
import rankingService from '../services/rankingService';
import friendService from '../services/friendService';
import invitationService from '../services/invitationService';
import groupDataService from '../services/groupDataService';

export default function UserProfileScreen({ route, navigation }) {
  const { userId } = route.params;
  const [user, setUser] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [rankingStats, setRankingStats] = useState({
    weekScore: 0,
    totalScore: 0,
    badges: [],
    badgeCount: 0
  });
  const [isFriend, setIsFriend] = useState(false);
  const [requestSent, setRequestSent] = useState(false);

  useEffect(() => {
    loadUserProfile();
  }, []);

  const loadUserProfile = async () => {
    const allUsers = await authService.getAllUsers();
    const foundUser = allUsers.find(u => u.id === userId);
    setUser(foundUser);
    
    const loggedInUser = await authService.getCurrentUser();
    setCurrentUser(loggedInUser);
    
    if (foundUser) {
      const userRankingStats = await rankingService.getUserStats(foundUser.id);
      setRankingStats(userRankingStats);
      
      // Arkadaş mı kontrol et
      if (loggedInUser) {
        const friends = await friendService.getFriends(loggedInUser.id);
        setIsFriend(friends.some(f => f.friendId === userId));
      }
    }
  };

  const handleSendFriendRequest = async () => {
    if (!currentUser) return;
    
    const result = await friendService.sendFriendRequest(currentUser.id, userId);
    alert((result.success ? 'Başarılı: ' : 'Hata: ') + result.message);
    
    if (result.success) {
      setRequestSent(true);
    }
  };

  const handleSendGroupInvite = async () => {
    if (!currentUser) return;
    
    try {
      // Kullanıcının gruplarını al
      const memberships = await groupDataService.getUserGroupMemberships(currentUser.id);
      const allGroups = await groupDataService.getAllGroups();
      const userGroups = memberships.map(m => {
        const group = allGroups.find(g => g.id === m.groupId);
        return group;
      }).filter(g => g !== null && g !== undefined);
      
      if (userGroups.length === 0) {
        alert('Hata: Önce bir gruba katılmalısınız');
        return;
      }
      
      // Web uyumlu grup seçimi
      let groupList = 'Hangi gruba davet etmek istiyorsunuz?\n\n';
      userGroups.forEach((group, index) => {
        groupList += `${index + 1}. ${group.name}\n`;
      });
      groupList += '\nLütfen grup numarasını girin (İptal için 0 veya İptal):';
      
      const selection = prompt(groupList);
      
      // İptal edildi veya boş
      if (!selection || selection === '0' || selection.trim() === '') {
        return;
      }
      
      const groupIndex = parseInt(selection.trim()) - 1;
      
      // Geçerli sayı kontrolü
      if (isNaN(groupIndex)) {
        alert('Hata: Lütfen geçerli bir sayı girin');
        return;
      }
      
      if (groupIndex >= 0 && groupIndex < userGroups.length) {
        const selectedGroup = userGroups[groupIndex];
        
        if (!selectedGroup || !selectedGroup.id || !selectedGroup.name) {
          alert('Hata: Grup bilgisi bulunamadı');
          return;
        }
        
        const result = await invitationService.sendGroupInvitation(
          currentUser.id,
          userId,
          selectedGroup.id,
          selectedGroup.name
        );
        alert((result.success ? 'Başarılı: ' : 'Hata: ') + result.message);
      } else {
        alert('Hata: Geçersiz grup numarası. Lütfen 1 ile ' + userGroups.length + ' arasında bir sayı girin');
      }
    } catch (error) {
      console.error('Grup daveti gönderilirken hata:', error);
      alert('Hata: Grup daveti gönderilemedi - ' + error.message);
    }
  };

  if (!user) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Kullanıcı bulunamadı</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{user.username[0].toUpperCase()}</Text>
        </View>
        <Text style={styles.username}>{user.username}</Text>
        {user.bio && (
          <Text style={styles.bioText}>{user.bio}</Text>
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🏆 Ranking</Text>
        <View style={styles.rankingCard}>
          <View style={styles.rankingRow}>
            <Text style={styles.rankingLabel}>Bu Hafta:</Text>
            <Text style={styles.rankingValue}>{rankingStats.weekScore} puan</Text>
          </View>
          <View style={styles.rankingRow}>
            <Text style={styles.rankingLabel}>Toplam:</Text>
            <Text style={styles.rankingValue}>{rankingStats.totalScore} puan</Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🎖️ Rozetler ({rankingStats.badgeCount})</Text>
        {rankingStats.badges.length > 0 ? (
          <View style={styles.badgesContainer}>
            {rankingStats.badges.map((badge, index) => (
              <View key={index} style={styles.badgeCard}>
                <Text style={styles.badgeEmoji}>{badge.emoji}</Text>
                <Text style={styles.badgeName}>{badge.badgeName}</Text>
                <Text style={styles.badgeWeek}>{badge.weekKey}</Text>
              </View>
            ))}
          </View>
        ) : (
          <Text style={styles.noBadges}>Henüz rozet kazanılmadı</Text>
        )}
      </View>

      {currentUser && currentUser.id !== userId && (
        <View style={styles.actionsSection}>
          {!isFriend && !requestSent && (
            <TouchableOpacity style={styles.addFriendBtn} onPress={handleSendFriendRequest}>
              <Text style={styles.addFriendBtnText}>➕ Arkadaş Ekle</Text>
            </TouchableOpacity>
          )}
          
          {requestSent && (
            <View style={styles.requestSentBadge}>
              <Text style={styles.requestSentText}>✓ İstek Gönderildi</Text>
            </View>
          )}
          
          {isFriend && (
            <TouchableOpacity style={styles.inviteBtn} onPress={handleSendGroupInvite}>
              <Text style={styles.inviteBtnText}>📨 Gruba Davet Et</Text>
            </TouchableOpacity>
          )}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  header: {
    alignItems: 'center',
    padding: 30,
    backgroundColor: '#16213e',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#e94560',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  avatarText: {
    fontSize: 36,
    color: '#fff',
    fontWeight: 'bold',
  },
  username: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  bioText: {
    fontSize: 14,
    color: '#aaa',
    textAlign: 'center',
    fontStyle: 'italic',
    paddingHorizontal: 20,
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 15,
  },
  rankingCard: {
    backgroundColor: '#16213e',
    padding: 20,
    borderRadius: 10,
  },
  rankingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  rankingLabel: {
    fontSize: 16,
    color: '#aaa',
  },
  rankingValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#e94560',
  },
  badgesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  badgeCard: {
    backgroundColor: '#16213e',
    padding: 15,
    borderRadius: 10,
    margin: 5,
    alignItems: 'center',
    minWidth: 100,
  },
  badgeEmoji: {
    fontSize: 36,
    marginBottom: 5,
  },
  badgeName: {
    fontSize: 12,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 3,
  },
  badgeWeek: {
    fontSize: 10,
    color: '#888',
  },
  noBadges: {
    color: '#888',
    textAlign: 'center',
    padding: 20,
  },
  errorText: {
    color: '#fff',
    fontSize: 18,
    textAlign: 'center',
    marginTop: 50,
  },
  actionsSection: {
    padding: 20,
  },
  addFriendBtn: {
    backgroundColor: '#e94560',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  addFriendBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  inviteBtn: {
    backgroundColor: '#0f3460',
    padding: 15,
    borderRadius: 10,
  },
  inviteBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  requestSentBadge: {
    backgroundColor: '#16213e',
    padding: 15,
    borderRadius: 10,
  },
  requestSentText: {
    color: '#4ade80',
    fontSize: 16,
    textAlign: 'center',
  },
});

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import authService from '../services/authService';
import rankingService from '../services/rankingService';
import storageService from '../services/storageService';
import streakService from '../services/streakService';
import friendService from '../services/friendService';
import groupDataService from '../services/groupDataService';
import invitationService from '../services/invitationService';
import StreakDisplay from '../components/StreakDisplay';

export default function ProfileScreen({ navigation }) {
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({
    completedPomodoros: 0,
    totalMinutes: 0,
    streak: 0
  });
  const [displayTime, setDisplayTime] = useState(0);
  const [timeLabel, setTimeLabel] = useState('dakika');
  const [rankingStats, setRankingStats] = useState({
    weekScore: 0,
    totalScore: 0,
    badges: [],
    badgeCount: 0
  });
  const [streakData, setStreakData] = useState({
    currentStreak: 0,
    longestStreak: 0,
    totalDays: 0
  });
  const [friends, setFriends] = useState([]);
  const [friendRequests, setFriendRequests] = useState([]);
  const [groupInvitations, setGroupInvitations] = useState([]);
  const [userGroups, setUserGroups] = useState([]);
  const [isEditingBio, setIsEditingBio] = useState(false);
  const [bio, setBio] = useState('');

  useEffect(() => {
    loadProfile();
    
    const unsubscribe = navigation.addListener('focus', () => {
      loadProfile();
    });

    return unsubscribe;
  }, [navigation]);

  const loadProfile = async () => {
    const currentUser = await authService.getCurrentUser();
    setUser(currentUser);
    setBio(currentUser?.bio || '');
    
    if (currentUser) {
      const pomodoroStats = await storageService.getStatistics();
      setStats(pomodoroStats);
      
      // Zaman formatını al ve dönüştür
      const timeFormat = await storageService.getTimeFormat();
      const convertedTime = storageService.convertTime(pomodoroStats.totalMinutes, timeFormat);
      setDisplayTime(convertedTime);
      setTimeLabel(storageService.getTimeLabel(timeFormat));
      
      const userRankingStats = await rankingService.getUserStats(currentUser.id);
      setRankingStats(userRankingStats);
      
      const userStreakData = await streakService.getStreakData(currentUser.id);
      setStreakData(userStreakData);
      
      // Arkadaşları yükle
      const friendsList = await friendService.getFriends(currentUser.id);
      const allUsers = await authService.getAllUsers();
      const friendsWithDetails = friendsList.map(f => {
        const friendUser = allUsers.find(u => u.id === f.friendId);
        return {
          ...f,
          username: friendUser?.username || 'Bilinmeyen'
        };
      });
      setFriends(friendsWithDetails);
      
      // Arkadaşlık isteklerini yükle
      const requests = await friendService.getPendingRequests(currentUser.id);
      const requestsWithDetails = await Promise.all(
        requests.map(async (req) => {
          const fromUser = allUsers.find(u => u.id === req.fromUserId);
          return {
            ...req,
            fromUsername: fromUser?.username || 'Bilinmeyen'
          };
        })
      );
      setFriendRequests(requestsWithDetails);
      
      // Kullanıcının gruplarını yükle
      const memberships = await groupDataService.getUserGroupMemberships(currentUser.id);
      const allGroups = await groupDataService.getAllGroups();
      const userGroupsList = memberships.map(m => {
        const group = allGroups.find(g => g.id === m.groupId);
        return group ? { ...group, joinedAt: m.joinedAt } : null;
      }).filter(g => g !== null);
      setUserGroups(userGroupsList);
      
      // Grup davetlerini yükle
      const invitations = await invitationService.getPendingInvitations(currentUser.id);
      const invitationsWithDetails = await Promise.all(
        invitations.map(async (inv) => {
          const fromUser = allUsers.find(u => u.id === inv.fromUserId);
          return {
            ...inv,
            fromUsername: fromUser?.username || 'Bilinmeyen'
          };
        })
      );
      setGroupInvitations(invitationsWithDetails);
    }
  };

  const handleSaveBio = async () => {
    if (user) {
      const success = await authService.updateUserBio(user.id, bio);
      if (success) {
        alert('Başarılı: Açıklama güncellendi');
        setIsEditingBio(false);
        loadProfile();
      } else {
        alert('Hata: Açıklama güncellenemedi');
      }
    }
  };

  const handleAcceptFriendRequest = async (requestId) => {
    const result = await friendService.acceptFriendRequest(requestId, user.id);
    alert((result.success ? 'Başarılı: ' : 'Hata: ') + result.message);
    if (result.success) {
      loadProfile();
    }
  };

  const handleRejectFriendRequest = async (requestId) => {
    const result = await friendService.rejectFriendRequest(requestId, user.id);
    if (result.success) {
      loadProfile();
    }
  };

  const handleAcceptGroupInvitation = async (invitationId) => {
    const result = await invitationService.acceptInvitation(invitationId, user.id);
    
    if (result.success) {
      // Gruba katıl
      const joinResult = await groupDataService.joinGroup(user.id, result.groupId);
      
      if (joinResult.success) {
        alert('Başarılı: Gruba katıldınız!');
      } else {
        alert('Hata: ' + joinResult.message);
      }
      
      loadProfile();
    } else {
      alert('Hata: ' + result.message);
    }
  };

  const handleRejectGroupInvitation = async (invitationId) => {
    const result = await invitationService.rejectInvitation(invitationId, user.id);
    if (result.success) {
      loadProfile();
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
        
        <View style={styles.bioSection}>
          {isEditingBio ? (
            <View style={styles.bioEditContainer}>
              <TextInput
                style={styles.bioInput}
                placeholder="Üniversite, hedefler, ilgi alanları..."
                placeholderTextColor="#888"
                value={bio}
                onChangeText={setBio}
                multiline
                numberOfLines={3}
              />
              <View style={styles.bioButtons}>
                <TouchableOpacity style={styles.bioSaveBtn} onPress={handleSaveBio}>
                  <Text style={styles.bioSaveBtnText}>Kaydet</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.bioCancelBtn} 
                  onPress={() => {
                    setIsEditingBio(false);
                    setBio(user.bio || '');
                  }}
                >
                  <Text style={styles.bioCancelBtnText}>İptal</Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <TouchableOpacity onPress={() => setIsEditingBio(true)}>
              <Text style={styles.bioText}>
                {user.bio || '✏️ Açıklama ekle (üniversite, hedefler...)'}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      <StreakDisplay 
        currentStreak={streakData.currentStreak}
        longestStreak={streakData.longestStreak}
        totalDays={streakData.totalDays}
      />

      {friendRequests.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📬 Arkadaşlık İstekleri ({friendRequests.length})</Text>
          {friendRequests.map((request) => (
            <View key={request.id} style={styles.requestCard}>
              <Text style={styles.requestText}>{request.fromUsername}</Text>
              <View style={styles.requestButtons}>
                <TouchableOpacity
                  style={styles.acceptBtn}
                  onPress={() => handleAcceptFriendRequest(request.id)}
                >
                  <Text style={styles.acceptBtnText}>✓</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.rejectBtn}
                  onPress={() => handleRejectFriendRequest(request.id)}
                >
                  <Text style={styles.rejectBtnText}>✕</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      )}

      {groupInvitations.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📨 Grup Davetleri ({groupInvitations.length})</Text>
          {groupInvitations.map((invitation) => (
            <View key={invitation.id} style={styles.requestCard}>
              <View>
                <Text style={styles.requestText}>{invitation.fromUsername}</Text>
                <Text style={styles.invitationGroupName}>{invitation.groupName}</Text>
              </View>
              <View style={styles.requestButtons}>
                <TouchableOpacity
                  style={styles.acceptBtn}
                  onPress={() => handleAcceptGroupInvitation(invitation.id)}
                >
                  <Text style={styles.acceptBtnText}>✓</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.rejectBtn}
                  onPress={() => handleRejectGroupInvitation(invitation.id)}
                >
                  <Text style={styles.rejectBtnText}>✕</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      )}

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>👥 Arkadaşlar ({friends.length})</Text>
        {friends.length > 0 ? (
          <View style={styles.friendsContainer}>
            {friends.map((friend, index) => (
              <TouchableOpacity
                key={index}
                style={styles.friendCard}
                onPress={() => navigation.navigate('UserProfile', { userId: friend.friendId })}
              >
                <View style={styles.friendAvatar}>
                  <Text style={styles.friendAvatarText}>
                    {friend.username?.[0]?.toUpperCase() || '?'}
                  </Text>
                </View>
                <Text style={styles.friendName} numberOfLines={1}>
                  {friend.username || 'Bilinmeyen'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          <Text style={styles.noFriends}>Henüz arkadaş eklenmedi</Text>
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🏢 Gruplarım ({userGroups.length}/5)</Text>
        {userGroups.length > 0 ? (
          <View>
            {userGroups.map((group, index) => (
              <TouchableOpacity
                key={index}
                style={styles.groupCard}
                onPress={() => navigation.navigate('GroupSession', { 
                  group, 
                  userId: user.id, 
                  userName: user.username 
                })}
              >
                <Text style={styles.groupCardName}>{group.name}</Text>
                <Text style={styles.groupCardDesc}>{group.description}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          <Text style={styles.noFriends}>Henüz gruba katılmadınız</Text>
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📊 İstatistikler</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{stats.completedPomodoros}</Text>
            <Text style={styles.statLabel}>Tamamlanan</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{displayTime}</Text>
            <Text style={styles.statLabel}>{timeLabel}</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{stats.streak}</Text>
            <Text style={styles.statLabel}>Seri</Text>
          </View>
        </View>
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

      <TouchableOpacity
        style={styles.logoutButton}
        onPress={async () => {
          await authService.logout();
          navigation.replace('Login');
        }}
      >
        <Text style={styles.logoutButtonText}>Çıkış Yap</Text>
      </TouchableOpacity>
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
  bioSection: {
    width: '100%',
    marginTop: 10,
  },
  bioText: {
    fontSize: 14,
    color: '#aaa',
    textAlign: 'center',
    fontStyle: 'italic',
    padding: 10,
  },
  bioEditContainer: {
    width: '100%',
  },
  bioInput: {
    backgroundColor: '#1a1a2e',
    color: '#fff',
    padding: 15,
    borderRadius: 10,
    fontSize: 14,
    minHeight: 80,
    textAlignVertical: 'top',
  },
  bioButtons: {
    flexDirection: 'row',
    marginTop: 10,
    justifyContent: 'center',
  },
  bioSaveBtn: {
    backgroundColor: '#e94560',
    padding: 10,
    borderRadius: 8,
    marginRight: 10,
    minWidth: 80,
  },
  bioSaveBtnText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  bioCancelBtn: {
    backgroundColor: '#0f3460',
    padding: 10,
    borderRadius: 8,
    minWidth: 80,
  },
  bioCancelBtnText: {
    color: '#fff',
    textAlign: 'center',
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
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statCard: {
    backgroundColor: '#16213e',
    padding: 15,
    borderRadius: 10,
    flex: 1,
    marginHorizontal: 5,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#e94560',
  },
  statLabel: {
    fontSize: 12,
    color: '#aaa',
    marginTop: 5,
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
  requestCard: {
    backgroundColor: '#16213e',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  requestText: {
    color: '#fff',
    fontSize: 16,
  },
  invitationGroupName: {
    color: '#e94560',
    fontSize: 12,
    marginTop: 3,
  },
  requestButtons: {
    flexDirection: 'row',
  },
  acceptBtn: {
    backgroundColor: '#4ade80',
    padding: 10,
    borderRadius: 8,
    marginRight: 10,
    minWidth: 40,
  },
  acceptBtnText: {
    color: '#fff',
    fontSize: 18,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  rejectBtn: {
    backgroundColor: '#ef4444',
    padding: 10,
    borderRadius: 8,
    minWidth: 40,
  },
  rejectBtnText: {
    color: '#fff',
    fontSize: 18,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  friendsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  friendCard: {
    backgroundColor: '#16213e',
    padding: 10,
    borderRadius: 10,
    margin: 5,
    alignItems: 'center',
    width: 80,
  },
  friendAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#e94560',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 5,
  },
  friendAvatarText: {
    fontSize: 20,
    color: '#fff',
    fontWeight: 'bold',
  },
  friendName: {
    fontSize: 12,
    color: '#fff',
    textAlign: 'center',
  },
  noFriends: {
    color: '#888',
    textAlign: 'center',
    padding: 20,
  },
  groupCard: {
    backgroundColor: '#16213e',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  groupCardName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  groupCardDesc: {
    fontSize: 12,
    color: '#aaa',
  },
  logoutButton: {
    backgroundColor: '#0f3460',
    padding: 15,
    borderRadius: 10,
    margin: 20,
  },
  logoutButtonText: {
    color: '#e94560',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  errorText: {
    color: '#fff',
    fontSize: 18,
    textAlign: 'center',
    marginTop: 50,
  },
});

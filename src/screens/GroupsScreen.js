import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import groupDataService from '../services/groupDataService';
import authService from '../services/authService';

export default function GroupsScreen({ navigation }) {
  const [groups, setGroups] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    loadGroups();
    loadUser();
    
    const unsubscribe = navigation.addListener('focus', () => {
      loadGroups();
    });

    return unsubscribe;
  }, [navigation]);

  const loadGroups = async () => {
    const allGroups = await groupDataService.getAllGroups();
    console.log('Yüklenen gruplar:', allGroups);
    
    // Her grup için üye sayısını güncelle
    const groupsWithMembers = await Promise.all(
      allGroups.map(async (group) => {
        const members = await groupDataService.getGroupMembers(group.id);
        return {
          ...group,
          members: members.length
        };
      })
    );
    
    setGroups(groupsWithMembers);
  };

  const loadUser = async () => {
    const user = await authService.getCurrentUser();
    setCurrentUser(user);
  };

  const joinGroup = async (group) => {
    if (!currentUser) {
      alert('Lütfen önce giriş yapın');
      return;
    }

    // Gruba katılma kontrolü
    const result = await groupDataService.joinGroup(currentUser.id, group.id);
    
    if (!result.success) {
      alert(result.message);
      return;
    }
    
    navigation.navigate('GroupSession', { 
      group, 
      userId: currentUser.id, 
      userName: currentUser.username 
    });
  };

  const renderGroup = ({ item }) => (
    <TouchableOpacity
      style={styles.groupCard}
      onPress={() => joinGroup(item)}
    >
      <View style={styles.groupHeader}>
        <Text style={styles.groupName}>{item.name}</Text>
        <Text style={styles.creatorText}>👤 {item.creatorName}</Text>
      </View>
      <Text style={styles.groupDesc}>{item.description}</Text>
      <View style={styles.groupFooter}>
        <Text style={styles.memberCount}>👥 {item.members}/{item.maxMembers}</Text>
        <Text style={styles.dateText}>
          {new Date(item.createdAt).toLocaleDateString('tr-TR')}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Online Pomodoro Grupları</Text>
      
      {currentUser && (
        <Text style={styles.welcomeText}>Hoş geldin, {currentUser.username}!</Text>
      )}

      <TouchableOpacity
        style={styles.createButton}
        onPress={() => navigation.navigate('CreateGroup')}
      >
        <Text style={styles.createButtonText}>+ Yeni Grup Oluştur</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.rankingButton}
        onPress={() => navigation.navigate('GroupRanking', { groupId: 'global' })}
      >
        <Text style={styles.rankingButtonText}>🏆 Genel Sıralama</Text>
      </TouchableOpacity>

      <FlatList
        data={groups}
        renderItem={renderGroup}
        keyExtractor={item => item.id}
        style={styles.list}
        onRefresh={loadGroups}
        refreshing={false}
      />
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
    marginBottom: 10,
    textAlign: 'center',
  },
  welcomeText: {
    fontSize: 16,
    color: '#e94560',
    textAlign: 'center',
    marginBottom: 15,
  },
  createButton: {
    backgroundColor: '#e94560',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  createButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  rankingButton: {
    backgroundColor: '#0f3460',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  rankingButtonText: {
    color: '#e94560',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  list: {
    flex: 1,
  },
  groupCard: {
    backgroundColor: '#16213e',
    padding: 20,
    borderRadius: 10,
    marginBottom: 15,
  },
  groupHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  groupName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    flex: 1,
  },
  creatorText: {
    fontSize: 12,
    color: '#aaa',
  },
  groupDesc: {
    fontSize: 14,
    color: '#aaa',
    marginBottom: 10,
  },
  groupFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  memberCount: {
    fontSize: 14,
    color: '#e94560',
  },
  dateText: {
    fontSize: 12,
    color: '#888',
  },
});

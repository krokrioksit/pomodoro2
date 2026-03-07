import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { POMODORO_TEMPLATES } from '../data/pomodoroTemplates';
import StatisticsCard from '../components/StatisticsCard';
import StreakDisplay from '../components/StreakDisplay';
import storageService from '../services/storageService';
import authService from '../services/authService';
import streakService from '../services/streakService';
import notificationService from '../services/notificationService';

export default function HomeScreen({ navigation }) {
  const [selectedTemplate, setSelectedTemplate] = useState(POMODORO_TEMPLATES[0]);
  const [stats, setStats] = useState({
    completedPomodoros: 0,
    totalMinutes: 0,
    streak: 0
  });
  const [streakData, setStreakData] = useState({
    currentStreak: 0,
    longestStreak: 0,
    totalDays: 0,
    completedToday: false
  });
  const [refreshKey, setRefreshKey] = useState(0);
  const [showAdminButton, setShowAdminButton] = useState(false);

  // Admin IP kontrolü
  const ADMIN_IP = '192.168.1.100'; // Sizin IP adresiniz

  useEffect(() => {
    loadStatistics();
    loadStreakData();
    setupDailyNotifications();
    checkAdminAccess();
    
    const unsubscribe = navigation.addListener('focus', () => {
      loadStatistics();
      loadStreakData();
      // StatisticsCard'ı yeniden render etmek için key'i değiştir
      setRefreshKey(prev => prev + 1);
    });

    return unsubscribe;
  }, [navigation]);

  const checkAdminAccess = async () => {
    try {
      // IP adresini kontrol et
      const response = await fetch('https://api.ipify.org?format=json');
      const data = await response.json();
      const userIP = data.ip;
      
      console.log('Kullanıcı IP:', userIP);
      console.log('Admin IP:', ADMIN_IP);
      
      if (userIP === ADMIN_IP) {
        setShowAdminButton(true);
      } else {
        setShowAdminButton(false);
      }
    } catch (error) {
      console.error('IP kontrolü yapılamadı:', error);
      // Hata durumunda admin butonunu gizle
      setShowAdminButton(false);
    }
  };

  const loadStatistics = async () => {
    const statistics = await storageService.getStatistics();
    console.log('İstatistikler:', statistics);
    setStats(statistics);
  };

  const loadStreakData = async () => {
    const user = await authService.getCurrentUser();
    if (user) {
      const data = await streakService.checkStreakStatus(user.id);
      setStreakData(data);
      
      // Streak risk altındaysa bildirim gönder
      if (data.streakAtRisk && data.currentStreak > 0) {
        notificationService.sendStreakReminder(data.currentStreak);
      }
    }
  };

  const setupDailyNotifications = async () => {
    await notificationService.scheduleDailyReminders();
  };

  const renderTemplate = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.templateCard,
        selectedTemplate.id === item.id && styles.selectedCard
      ]}
      onPress={() => setSelectedTemplate(item)}
    >
      <Text style={styles.templateName}>{item.name}</Text>
      <Text style={styles.templateDesc}>{item.description}</Text>
      <Text style={styles.templateTime}>
        {item.workDuration} dk çalışma / {item.shortBreak} dk mola
      </Text>
      <Text style={styles.scientific}>{item.scientific}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pomodoro Şablonları</Text>
      
      <StreakDisplay 
        currentStreak={streakData.currentStreak}
        longestStreak={streakData.longestStreak}
        totalDays={streakData.totalDays}
      />
      
      {streakData.completedToday && (
        <View style={styles.completedBadge}>
          <Text style={styles.completedText}>✅ Bugün tamamlandı!</Text>
        </View>
      )}
      
      <StatisticsCard 
        key={refreshKey}
        completedPomodoros={stats.completedPomodoros}
        totalMinutes={stats.totalMinutes}
        streak={stats.streak}
      />
      
      <FlatList
        data={POMODORO_TEMPLATES}
        renderItem={renderTemplate}
        keyExtractor={item => item.id}
        horizontal
        showsHorizontalScrollIndicator={true}
        style={[styles.list, { maxHeight: 140 }]}
      />

      <TouchableOpacity
        style={styles.startButton}
        onPress={() => navigation.navigate('Timer', { template: selectedTemplate })}
      >
        <Text style={styles.startButtonText}>Başla</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.groupButton}
        onPress={() => navigation.navigate('Groups')}
      >
        <Text style={styles.groupButtonText}>Gruplara Katıl</Text>
      </TouchableOpacity>

      <View style={styles.bottomButtons}>
        <TouchableOpacity
          style={styles.smallButton}
          onPress={() => navigation.navigate('Profile')}
        >
          <Text style={styles.smallButtonText}>👤 Hesabım</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.smallButton}
          onPress={() => navigation.navigate('UserSearch')}
        >
          <Text style={styles.smallButtonText}>🔍 Kullanıcı Ara</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.feedbackButton}
        onPress={() => navigation.navigate('Feedback')}
      >
        <Text style={styles.feedbackButtonText}>💬 Geri Bildirim</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.settingsButton}
        onPress={() => navigation.navigate('Settings')}
      >
        <Text style={styles.settingsButtonText}>⚙️ Ayarlar</Text>
      </TouchableOpacity>

      {showAdminButton && (
        <TouchableOpacity
          style={styles.adminButton}
          onPress={() => navigation.navigate('Admin')}
        >
          <Text style={styles.adminButtonText}>🔐 Admin</Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity
        style={styles.logoutButton}
        onPress={async () => {
          await authService.logout();
          navigation.replace('Login');
        }}
      >
        <Text style={styles.logoutButtonText}>Çıkış Yap</Text>
      </TouchableOpacity>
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
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
    textAlign: 'center',
  },
  completedBadge: {
    backgroundColor: '#0f3460',
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
  },
  completedText: {
    color: '#4ade80',
    fontSize: 14,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  list: {
    flex: 1,
  },
  templateCard: {
    backgroundColor: '#16213e',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedCard: {
    borderColor: '#e94560',
  },
  templateName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  templateDesc: {
    fontSize: 14,
    color: '#aaa',
    marginBottom: 8,
  },
  templateTime: {
    fontSize: 16,
    color: '#e94560',
    marginBottom: 5,
  },
  scientific: {
    fontSize: 12,
    color: '#888',
    fontStyle: 'italic',
  },
  startButton: {
    backgroundColor: '#e94560',
    padding: 18,
    borderRadius: 10,
    marginTop: 10,
  },
  startButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  groupButton: {
    backgroundColor: '#0f3460',
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
  },
  groupButtonText: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
  },
  bottomButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  smallButton: {
    backgroundColor: '#16213e',
    padding: 12,
    borderRadius: 10,
    flex: 1,
    marginHorizontal: 5,
  },
  smallButtonText: {
    color: '#fff',
    fontSize: 14,
    textAlign: 'center',
  },
  settingsButton: {
    backgroundColor: '#16213e',
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
  },
  settingsButtonText: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
  },
  feedbackButton: {
    backgroundColor: '#0f3460',
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#e94560',
  },
  feedbackButtonText: {
    color: '#e94560',
    fontSize: 16,
    textAlign: 'center',
    fontWeight: '600',
  },
  adminButton: {
    backgroundColor: '#8b5cf6',
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
  },
  adminButtonText: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
  },
  logoutButton: {
    backgroundColor: '#0f3460',
    padding: 12,
    borderRadius: 10,
    marginTop: 10,
  },
  logoutButtonText: {
    color: '#e94560',
    fontSize: 14,
    textAlign: 'center',
  },
});

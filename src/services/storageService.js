import AsyncStorage from '@react-native-async-storage/async-storage';
import apiService from './apiService';

class StorageService {
  async getTimeFormat() {
    try {
      const user = await AsyncStorage.getItem('currentUser');
      if (!user) return 'minutes';
      
      const userId = JSON.parse(user).id;
      const response = await apiService.getSettings(userId);
      
      return response.success ? response.settings.time_format : 'minutes';
    } catch (error) {
      console.error('Zaman formatı alınamadı:', error);
      return 'minutes';
    }
  }

  convertTime(minutes, format) {
    switch (format) {
      case 'seconds':
        return Math.round(minutes * 60);
      case 'hours':
        return Math.round((minutes / 60) * 10) / 10;
      case 'minutes':
      default:
        return minutes;
    }
  }

  getTimeLabel(format) {
    switch (format) {
      case 'seconds': return 'saniye';
      case 'hours': return 'saat';
      case 'minutes':
      default: return 'dakika';
    }
  }

  async savePomodoro(pomodoroData) {
    try {
      const user = await AsyncStorage.getItem('currentUser');
      if (!user) return;
      
      const userId = JSON.parse(user).id;
      
      await apiService.savePomodoro(
        userId,
        pomodoroData.template,
        pomodoroData.duration,
        true,
        false
      );
      
      console.log('Pomodoro kaydedildi:', pomodoroData);
    } catch (error) {
      console.error('Pomodoro kaydedilemedi:', error);
    }
  }

  async savePartialPomodoro(pomodoroData) {
    try {
      const user = await AsyncStorage.getItem('currentUser');
      if (!user) return;
      
      const userId = JSON.parse(user).id;
      
      await apiService.savePomodoro(
        userId,
        pomodoroData.template,
        pomodoroData.duration,
        false,
        true
      );
      
      console.log('Kısmi pomodoro kaydedildi:', pomodoroData);
    } catch (error) {
      console.error('Kısmi pomodoro kaydedilemedi:', error);
    }
  }

  async getPomodoroHistory() {
    try {
      const user = await AsyncStorage.getItem('currentUser');
      if (!user) return [];
      
      const userId = JSON.parse(user).id;
      const response = await apiService.getPomodoroHistory(userId);
      
      return response.success ? response.history : [];
    } catch (error) {
      console.error('Geçmiş yüklenemedi:', error);
      return [];
    }
  }

  async getStatistics() {
    try {
      const user = await AsyncStorage.getItem('currentUser');
      if (!user) return {
        completedPomodoros: 0,
        totalMinutes: 0,
        streak: 0,
        todayCount: 0
      };
      
      const userId = JSON.parse(user).id;
      const response = await apiService.getStatistics(userId);
      
      if (response.success) {
        // Streak bilgisini de al
        const streakResponse = await apiService.getStreak(userId);
        const streak = streakResponse.success ? streakResponse.streak.currentStreak : 0;
        
        return {
          ...response.statistics,
          streak
        };
      }
      
      return {
        completedPomodoros: 0,
        totalMinutes: 0,
        streak: 0,
        todayCount: 0
      };
    } catch (error) {
      console.error('İstatistikler hesaplanamadı:', error);
      return {
        completedPomodoros: 0,
        totalMinutes: 0,
        streak: 0,
        todayCount: 0
      };
    }
  }
}

export default new StorageService();

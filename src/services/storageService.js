import AsyncStorage from '@react-native-async-storage/async-storage';

class StorageService {
  async getTimeFormat() {
    try {
      const format = await AsyncStorage.getItem('timeFormat');
      return format || 'minutes';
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
        return Math.round((minutes / 60) * 10) / 10; // 1 ondalık basamak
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
      const history = await this.getPomodoroHistory();
      history.push({
        ...pomodoroData,
        timestamp: Date.now()
      });
      await AsyncStorage.setItem('pomodoroHistory', JSON.stringify(history));
      console.log('Pomodoro kaydedildi:', pomodoroData);
      console.log('Toplam geçmiş:', history.length);
    } catch (error) {
      console.error('Pomodoro kaydedilemedi:', error);
    }
  }

  async savePartialPomodoro(pomodoroData) {
    try {
      const history = await this.getPomodoroHistory();
      history.push({
        ...pomodoroData,
        timestamp: Date.now(),
        partial: true
      });
      await AsyncStorage.setItem('pomodoroHistory', JSON.stringify(history));
      console.log('Kısmi pomodoro kaydedildi:', pomodoroData);
    } catch (error) {
      console.error('Kısmi pomodoro kaydedilemedi:', error);
    }
  }

  async getPomodoroHistory() {
    try {
      const data = await AsyncStorage.getItem('pomodoroHistory');
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Geçmiş yüklenemedi:', error);
      return [];
    }
  }

  async getStatistics() {
    try {
      const history = await this.getPomodoroHistory();
      
      const completedPomodoros = history.length;
      const totalMinutes = history.reduce((sum, p) => sum + p.duration, 0);
      
      const today = new Date().setHours(0, 0, 0, 0);
      const todayPomodoros = history.filter(p => p.timestamp >= today);
      
      let streak = 0;
      let currentDate = new Date().setHours(0, 0, 0, 0);
      
      while (true) {
        const dayPomodoros = history.filter(p => {
          const pDate = new Date(p.timestamp).setHours(0, 0, 0, 0);
          return pDate === currentDate;
        });
        
        if (dayPomodoros.length > 0) {
          streak++;
          currentDate -= 86400000;
        } else {
          break;
        }
      }

      return {
        completedPomodoros,
        totalMinutes,
        streak,
        todayCount: todayPomodoros.length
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

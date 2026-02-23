import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

class NotificationService {
  constructor() {
    this.dailyNotificationIds = [];
  }

  async requestPermissions() {
    const { status } = await Notifications.requestPermissionsAsync();
    return status === 'granted';
  }

  async scheduleDailyReminders() {
    try {
      await this.requestPermissions();
      
      // Önce mevcut bildirimleri iptal et
      await this.cancelDailyReminders();
      
      // Sabah 8:00
      const morningId = await Notifications.scheduleNotificationAsync({
        content: {
          title: '🌅 Günaydın!',
          body: 'Çalışmak için harika bir gün! Hadi başlayalım 🍅',
          sound: true,
        },
        trigger: {
          hour: 8,
          minute: 0,
          repeats: true,
        },
      });
      
      // Öğlen 12:00
      const noonId = await Notifications.scheduleNotificationAsync({
        content: {
          title: '☀️ Öğlen Motivasyonu',
          body: 'Haydi başlayalım! Bir pomodoro tamamla 🚀',
          sound: true,
        },
        trigger: {
          hour: 12,
          minute: 0,
          repeats: true,
        },
      });
      
      // Akşam 20:00
      const eveningId = await Notifications.scheduleNotificationAsync({
        content: {
          title: '🌙 Akşam Hatırlatması',
          body: 'Çok geç oldu! Haydi çalışalım 💪',
          sound: true,
        },
        trigger: {
          hour: 20,
          minute: 0,
          repeats: true,
        },
      });
      
      this.dailyNotificationIds = [morningId, noonId, eveningId];
      console.log('Günlük bildirimler ayarlandı');
    } catch (error) {
      console.error('Günlük bildirimler ayarlanamadı:', error);
    }
  }

  async cancelDailyReminders() {
    try {
      await Notifications.cancelAllScheduledNotificationsAsync();
      this.dailyNotificationIds = [];
      console.log('Günlük bildirimler iptal edildi');
    } catch (error) {
      console.error('Bildirimler iptal edilemedi:', error);
    }
  }

  async scheduleWorkEndNotification(minutes) {
    await this.requestPermissions();
    
    await Notifications.scheduleNotificationAsync({
      content: {
        title: '🍅 Pomodoro Tamamlandı!',
        body: 'Harika iş! Şimdi mola zamanı.',
        sound: true,
      },
      trigger: {
        seconds: minutes * 60,
      },
    });
  }

  async scheduleBreakEndNotification(minutes) {
    await this.requestPermissions();
    
    await Notifications.scheduleNotificationAsync({
      content: {
        title: '☕ Mola Bitti',
        body: 'Yeni bir çalışma seansına hazır mısın?',
        sound: true,
      },
      trigger: {
        seconds: minutes * 60,
      },
    });
  }

  async cancelAllNotifications() {
    await Notifications.cancelAllScheduledNotificationsAsync();
  }

  async sendImmediateNotification(title, body) {
    await this.requestPermissions();
    
    await Notifications.scheduleNotificationAsync({
      content: {
        title,
        body,
        sound: true,
      },
      trigger: null,
    });
  }

  async sendStreakReminder(streakCount) {
    await this.requestPermissions();
    
    await Notifications.scheduleNotificationAsync({
      content: {
        title: '🔥 Streak Risk Altında!',
        body: `${streakCount} günlük seriniz sona erecek! Bugün bir pomodoro tamamlayın.`,
        sound: true,
      },
      trigger: null,
    });
  }
}

export default new NotificationService();

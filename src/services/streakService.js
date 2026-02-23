import AsyncStorage from '@react-native-async-storage/async-storage';

class StreakService {
  async updateStreak(userId) {
    try {
      console.log('=== STREAK GÜNCELLEME BAŞLADI ===');
      console.log('User ID:', userId);
      
      const streakData = await this.getStreakData(userId);
      console.log('Mevcut streak verisi:', streakData);
      
      const today = this.getTodayKey();
      console.log('Bugünün tarihi:', today);
      
      // Bugün zaten pomodoro tamamlanmış mı?
      if (streakData.lastCompletedDate === today) {
        console.log('Bugün zaten pomodoro tamamlandı, streak güncellenmedi');
        return streakData.currentStreak;
      }
      
      const yesterday = this.getYesterdayKey();
      console.log('Dünün tarihi:', yesterday);
      console.log('Son tamamlanan tarih:', streakData.lastCompletedDate);
      
      // Dün tamamlanmış mı?
      if (streakData.lastCompletedDate === yesterday) {
        // Streak devam ediyor
        console.log('Streak devam ediyor, +1 ekleniyor');
        streakData.currentStreak += 1;
      } else if (streakData.lastCompletedDate === today) {
        // Bugün zaten tamamlanmış
        console.log('Bugün zaten tamamlanmış');
      } else {
        // Streak kırıldı, yeniden başla
        console.log('Streak kırıldı, yeniden başlatılıyor');
        streakData.currentStreak = 1;
      }
      
      streakData.lastCompletedDate = today;
      
      // En yüksek streak'i güncelle
      if (streakData.currentStreak > streakData.longestStreak) {
        streakData.longestStreak = streakData.currentStreak;
      }
      
      // Toplam gün sayısını artır
      if (!streakData.completedDates.includes(today)) {
        streakData.completedDates.push(today);
        streakData.totalDays = streakData.completedDates.length;
      }
      
      await AsyncStorage.setItem(`streak_${userId}`, JSON.stringify(streakData));
      
      console.log('Güncellenmiş streak verisi:', streakData);
      console.log(`Streak güncellendi: ${streakData.currentStreak} gün`);
      console.log('=== STREAK GÜNCELLEME BİTTİ ===');
      
      return streakData.currentStreak;
    } catch (error) {
      console.error('Streak güncellenemedi:', error);
      return 0;
    }
  }

  async getStreakData(userId) {
    try {
      const data = await AsyncStorage.getItem(`streak_${userId}`);
      if (data) {
        return JSON.parse(data);
      }
      
      return {
        currentStreak: 0,
        longestStreak: 0,
        lastCompletedDate: null,
        completedDates: [],
        totalDays: 0
      };
    } catch (error) {
      console.error('Streak verisi alınamadı:', error);
      return {
        currentStreak: 0,
        longestStreak: 0,
        lastCompletedDate: null,
        completedDates: [],
        totalDays: 0
      };
    }
  }

  getTodayKey() {
    const today = new Date();
    return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  }

  getYesterdayKey() {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    return `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;
  }

  async checkStreakStatus(userId) {
    const streakData = await this.getStreakData(userId);
    const today = this.getTodayKey();
    const yesterday = this.getYesterdayKey();
    
    // Bugün tamamlanmış mı?
    const completedToday = streakData.lastCompletedDate === today;
    
    // Streak risk altında mı? (dün tamamlanmamış)
    const streakAtRisk = streakData.lastCompletedDate !== today && 
                         streakData.lastCompletedDate !== yesterday &&
                         streakData.currentStreak > 0;
    
    return {
      ...streakData,
      completedToday,
      streakAtRisk
    };
  }
}

export default new StreakService();

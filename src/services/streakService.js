import apiService from './apiService';

class StreakService {
  async updateStreak(userId) {
    try {
      console.log('=== STREAK GÜNCELLEME BAŞLADI ===');
      console.log('User ID:', userId);
      
      const response = await apiService.updateStreak(userId);
      
      if (response.success) {
        console.log('Streak güncellendi:', response);
        console.log('=== STREAK GÜNCELLEME BİTTİ ===');
        return response.currentStreak;
      }
      
      return 0;
    } catch (error) {
      console.error('Streak güncellenemedi:', error);
      return 0;
    }
  }

  async getStreakData(userId) {
    try {
      const response = await apiService.getStreak(userId);
      
      if (response.success) {
        return {
          currentStreak: response.streak.currentStreak,
          longestStreak: response.streak.longestStreak,
          totalDays: response.streak.totalDays,
          completedToday: response.streak.completedToday
        };
      }
      
      return {
        currentStreak: 0,
        longestStreak: 0,
        totalDays: 0,
        completedToday: false
      };
    } catch (error) {
      console.error('Streak verisi alınamadı:', error);
      return {
        currentStreak: 0,
        longestStreak: 0,
        totalDays: 0,
        completedToday: false
      };
    }
  }

  async checkStreakStatus(userId) {
    return this.getStreakData(userId);
  }
}

export default new StreakService();

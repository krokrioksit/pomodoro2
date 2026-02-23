import AsyncStorage from '@react-native-async-storage/async-storage';
import storageService from './storageService';

class RankingService {
  async updateUserWeeklyScore(userId, pomodoroCount) {
    try {
      const rankings = await this.getWeeklyRankings();
      const weekKey = this.getCurrentWeekKey();
      
      if (!rankings[weekKey]) {
        rankings[weekKey] = {};
      }
      
      if (!rankings[weekKey][userId]) {
        rankings[weekKey][userId] = 0;
      }
      
      rankings[weekKey][userId] += pomodoroCount;
      
      await AsyncStorage.setItem('weeklyRankings', JSON.stringify(rankings));
      
      await this.checkAndAwardBadges(userId, weekKey);
    } catch (error) {
      console.error('Haftalık skor güncellenemedi:', error);
    }
  }

  async getWeeklyRankings() {
    try {
      const data = await AsyncStorage.getItem('weeklyRankings');
      return data ? JSON.parse(data) : {};
    } catch (error) {
      console.error('Ranking yüklenemedi:', error);
      return {};
    }
  }

  getCurrentWeekKey() {
    const now = new Date();
    const startOfYear = new Date(now.getFullYear(), 0, 1);
    const days = Math.floor((now - startOfYear) / (24 * 60 * 60 * 1000));
    const weekNumber = Math.ceil((days + startOfYear.getDay() + 1) / 7);
    return `${now.getFullYear()}-W${weekNumber}`;
  }

  async getGroupRanking(groupId) {
    try {
      const weekKey = this.getCurrentWeekKey();
      const rankings = await this.getWeeklyRankings();
      const groupRankings = rankings[weekKey] || {};
      
      const sorted = Object.entries(groupRankings)
        .map(([userId, score]) => ({ userId, score }))
        .sort((a, b) => b.score - a.score);
      
      return sorted;
    } catch (error) {
      console.error('Grup ranking alınamadı:', error);
      return [];
    }
  }

  async checkAndAwardBadges(userId, weekKey) {
    try {
      const rankings = await this.getWeeklyRankings();
      const weekRankings = rankings[weekKey] || {};
      
      const sorted = Object.entries(weekRankings)
        .sort((a, b) => b[1] - a[1])
        .map(([id]) => id);
      
      const position = sorted.indexOf(userId) + 1;
      
      if (position === 1) {
        await this.awardBadge(userId, 'aziz-sancar', 'Aziz Sancar', '🏆');
      } else if (position === 2) {
        await this.awardBadge(userId, 'oktay-sinanoglu', 'Oktay Sinanoğlu', '🥈');
      } else if (position === 3) {
        await this.awardBadge(userId, 'daron-acemoglu', 'Daron Acemoğlu', '🥉');
      }
    } catch (error) {
      console.error('Rozet kontrol hatası:', error);
    }
  }

  async awardBadge(userId, badgeId, badgeName, emoji) {
    try {
      const badges = await this.getUserBadges(userId);
      
      const existingBadge = badges.find(b => 
        b.badgeId === badgeId && 
        b.weekKey === this.getCurrentWeekKey()
      );
      
      if (!existingBadge) {
        badges.push({
          badgeId,
          badgeName,
          emoji,
          weekKey: this.getCurrentWeekKey(),
          awardedAt: Date.now()
        });
        
        await AsyncStorage.setItem(`badges_${userId}`, JSON.stringify(badges));
        console.log(`${badgeName} rozeti ${userId} kullanıcısına verildi!`);
      }
    } catch (error) {
      console.error('Rozet verilemedi:', error);
    }
  }

  async getUserBadges(userId) {
    try {
      const data = await AsyncStorage.getItem(`badges_${userId}`);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Rozetler yüklenemedi:', error);
      return [];
    }
  }

  async getUserStats(userId) {
    try {
      const weekKey = this.getCurrentWeekKey();
      const rankings = await this.getWeeklyRankings();
      const weekScore = rankings[weekKey]?.[userId] || 0;
      
      const allWeeks = Object.values(rankings);
      let totalScore = 0;
      allWeeks.forEach(week => {
        totalScore += week[userId] || 0;
      });
      
      const badges = await this.getUserBadges(userId);
      
      return {
        weekScore,
        totalScore,
        badges,
        badgeCount: badges.length
      };
    } catch (error) {
      console.error('Kullanıcı istatistikleri alınamadı:', error);
      return {
        weekScore: 0,
        totalScore: 0,
        badges: [],
        badgeCount: 0
      };
    }
  }
}

export default new RankingService();

const express = require('express');
const router = express.Router();
const db = require('../config/database');

// Streak güncelle
router.post('/update', async (req, res) => {
  try {
    const { userId } = req.body;

    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

    // Mevcut streak verisi
    const [streaks] = await db.query(
      'SELECT * FROM streaks WHERE user_id = ?',
      [userId]
    );

    let streak = streaks[0] || {
      user_id: userId,
      current_streak: 0,
      longest_streak: 0,
      last_completed_date: null,
      total_days: 0
    };

    // Bugün zaten tamamlanmış mı?
    const [todayCheck] = await db.query(
      'SELECT * FROM streak_dates WHERE user_id = ? AND completed_date = ?',
      [userId, today]
    );

    if (todayCheck.length > 0) {
      return res.json({ 
        success: true, 
        currentStreak: streak.current_streak,
        message: 'Bugün zaten tamamlandı' 
      });
    }

    // Streak hesapla
    if (streak.last_completed_date === yesterday) {
      streak.current_streak += 1;
    } else if (streak.last_completed_date !== today) {
      streak.current_streak = 1;
    }

    streak.last_completed_date = today;

    if (streak.current_streak > streak.longest_streak) {
      streak.longest_streak = streak.current_streak;
    }

    // Streak güncelle
    if (streaks.length === 0) {
      await db.query(
        'INSERT INTO streaks (user_id, current_streak, longest_streak, last_completed_date, total_days) VALUES (?, ?, ?, ?, ?)',
        [userId, streak.current_streak, streak.longest_streak, today, 1]
      );
    } else {
      await db.query(
        'UPDATE streaks SET current_streak = ?, longest_streak = ?, last_completed_date = ? WHERE user_id = ?',
        [streak.current_streak, streak.longest_streak, today, userId]
      );
    }

    // Bugünü streak_dates'e ekle
    await db.query(
      'INSERT IGNORE INTO streak_dates (user_id, completed_date) VALUES (?, ?)',
      [userId, today]
    );

    // Total days güncelle
    const [totalDays] = await db.query(
      'SELECT COUNT(*) as count FROM streak_dates WHERE user_id = ?',
      [userId]
    );

    await db.query(
      'UPDATE streaks SET total_days = ? WHERE user_id = ?',
      [totalDays[0].count, userId]
    );

    res.json({ 
      success: true, 
      currentStreak: streak.current_streak,
      longestStreak: streak.longest_streak,
      totalDays: totalDays[0].count
    });
  } catch (error) {
    console.error('Streak güncelleme hatası:', error);
    res.status(500).json({ success: false, message: 'Sunucu hatası' });
  }
});

// Streak bilgisi
router.get('/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    const [streaks] = await db.query(
      'SELECT * FROM streaks WHERE user_id = ?',
      [userId]
    );

    if (streaks.length === 0) {
      return res.json({
        success: true,
        streak: {
          currentStreak: 0,
          longestStreak: 0,
          totalDays: 0,
          completedToday: false
        }
      });
    }

    const today = new Date().toISOString().split('T')[0];
    const completedToday = streaks[0].last_completed_date === today;

    res.json({
      success: true,
      streak: {
        currentStreak: streaks[0].current_streak,
        longestStreak: streaks[0].longest_streak,
        totalDays: streaks[0].total_days,
        completedToday
      }
    });
  } catch (error) {
    console.error('Streak bilgisi hatası:', error);
    res.status(500).json({ success: false, message: 'Sunucu hatası' });
  }
});

module.exports = router;

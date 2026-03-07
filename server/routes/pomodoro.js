const express = require('express');
const router = express.Router();
const db = require('../config/database');

// Pomodoro kaydet
router.post('/save', async (req, res) => {
  try {
    const { userId, template, duration, completed, partial } = req.body;

    await db.query(
      'INSERT INTO pomodoro_history (user_id, template, duration, completed, partial) VALUES (?, ?, ?, ?, ?)',
      [userId, template, duration, completed || true, partial || false]
    );

    res.json({ success: true, message: 'Pomodoro kaydedildi' });
  } catch (error) {
    console.error('Pomodoro kaydetme hatası:', error);
    res.status(500).json({ success: false, message: 'Sunucu hatası' });
  }
});

// Kullanıcı geçmişi
router.get('/history/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    const [history] = await db.query(
      'SELECT * FROM pomodoro_history WHERE user_id = ? ORDER BY created_at DESC',
      [userId]
    );

    res.json({ success: true, history });
  } catch (error) {
    console.error('Geçmiş yükleme hatası:', error);
    res.status(500).json({ success: false, message: 'Sunucu hatası' });
  }
});

// İstatistikler
router.get('/statistics/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    const [stats] = await db.query(
      `SELECT 
        COUNT(*) as completedPomodoros,
        SUM(duration) as totalMinutes
      FROM pomodoro_history 
      WHERE user_id = ?`,
      [userId]
    );

    const [todayStats] = await db.query(
      `SELECT COUNT(*) as todayCount 
      FROM pomodoro_history 
      WHERE user_id = ? AND DATE(created_at) = CURDATE()`,
      [userId]
    );

    res.json({
      success: true,
      statistics: {
        completedPomodoros: stats[0].completedPomodoros || 0,
        totalMinutes: stats[0].totalMinutes || 0,
        todayCount: todayStats[0].todayCount || 0
      }
    });
  } catch (error) {
    console.error('İstatistik hatası:', error);
    res.status(500).json({ success: false, message: 'Sunucu hatası' });
  }
});

// Tüm pomodoro geçmişi (admin)
router.get('/all', async (req, res) => {
  try {
    const [history] = await db.query(
      `SELECT ph.*, u.username 
      FROM pomodoro_history ph 
      JOIN users u ON ph.user_id = u.id 
      ORDER BY ph.created_at DESC`
    );

    res.json({ success: true, history });
  } catch (error) {
    console.error('Tüm geçmiş yüklenemedi:', error);
    res.status(500).json({ success: false, message: 'Sunucu hatası' });
  }
});

module.exports = router;

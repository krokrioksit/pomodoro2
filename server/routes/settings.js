const express = require('express');
const router = express.Router();
const db = require('../config/database');

// Ayarları getir
router.get('/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    const [settings] = await db.query(
      'SELECT * FROM user_settings WHERE user_id = ?',
      [userId]
    );

    if (settings.length === 0) {
      // Varsayılan ayarlar oluştur
      await db.query(
        'INSERT INTO user_settings (user_id) VALUES (?)',
        [userId]
      );

      return res.json({
        success: true,
        settings: {
          sound_enabled: true,
          vibration_enabled: true,
          auto_lock_enabled: true,
          time_format: 'minutes'
        }
      });
    }

    res.json({ success: true, settings: settings[0] });
  } catch (error) {
    console.error('Ayarlar yüklenemedi:', error);
    res.status(500).json({ success: false, message: 'Sunucu hatası' });
  }
});

// Ayarları güncelle
router.put('/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const { sound_enabled, vibration_enabled, auto_lock_enabled, time_format } = req.body;

    await db.query(
      `UPDATE user_settings 
      SET sound_enabled = ?, vibration_enabled = ?, auto_lock_enabled = ?, time_format = ? 
      WHERE user_id = ?`,
      [sound_enabled, vibration_enabled, auto_lock_enabled, time_format, userId]
    );

    res.json({ success: true, message: 'Ayarlar güncellendi' });
  } catch (error) {
    console.error('Ayar güncelleme hatası:', error);
    res.status(500).json({ success: false, message: 'Sunucu hatası' });
  }
});

module.exports = router;

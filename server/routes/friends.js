const express = require('express');
const router = express.Router();
const db = require('../config/database');

// Arkadaşlık isteği gönder
router.post('/request', async (req, res) => {
  try {
    const { fromUserId, toUserId } = req.body;

    // Zaten arkadaş mı?
    const [existing] = await db.query(
      'SELECT * FROM friendships WHERE (user_id = ? AND friend_id = ?) OR (user_id = ? AND friend_id = ?)',
      [fromUserId, toUserId, toUserId, fromUserId]
    );

    if (existing.length > 0) {
      if (existing[0].status === 'accepted') {
        return res.status(400).json({ success: false, message: 'Zaten arkadaşsınız' });
      }
      if (existing[0].status === 'pending') {
        return res.status(400).json({ success: false, message: 'Zaten istek gönderilmiş' });
      }
    }

    await db.query(
      'INSERT INTO friendships (user_id, friend_id, status) VALUES (?, ?, ?)',
      [fromUserId, toUserId, 'pending']
    );

    res.json({ success: true, message: 'Arkadaşlık isteği gönderildi' });
  } catch (error) {
    console.error('Arkadaşlık isteği hatası:', error);
    res.status(500).json({ success: false, message: 'Sunucu hatası' });
  }
});

// İsteği kabul et
router.post('/accept', async (req, res) => {
  try {
    const { userId, friendId } = req.body;

    await db.query(
      'UPDATE friendships SET status = ? WHERE user_id = ? AND friend_id = ?',
      ['accepted', friendId, userId]
    );

    // Karşılıklı arkadaşlık oluştur
    await db.query(
      'INSERT INTO friendships (user_id, friend_id, status) VALUES (?, ?, ?)',
      [userId, friendId, 'accepted']
    );

    res.json({ success: true, message: 'Arkadaşlık isteği kabul edildi' });
  } catch (error) {
    console.error('İstek kabul hatası:', error);
    res.status(500).json({ success: false, message: 'Sunucu hatası' });
  }
});

// İsteği reddet
router.post('/reject', async (req, res) => {
  try {
    const { userId, friendId } = req.body;

    await db.query(
      'DELETE FROM friendships WHERE user_id = ? AND friend_id = ?',
      [friendId, userId]
    );

    res.json({ success: true, message: 'İstek reddedildi' });
  } catch (error) {
    console.error('İstek reddetme hatası:', error);
    res.status(500).json({ success: false, message: 'Sunucu hatası' });
  }
});

// Arkadaşları getir
router.get('/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    const [friends] = await db.query(
      `SELECT u.id, u.username, u.bio, f.created_at 
      FROM friendships f 
      JOIN users u ON f.friend_id = u.id 
      WHERE f.user_id = ? AND f.status = ?`,
      [userId, 'accepted']
    );

    res.json({ success: true, friends });
  } catch (error) {
    console.error('Arkadaşlar yüklenemedi:', error);
    res.status(500).json({ success: false, message: 'Sunucu hatası' });
  }
});

// Bekleyen istekler
router.get('/requests/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    const [requests] = await db.query(
      `SELECT u.id, u.username, u.bio, f.created_at 
      FROM friendships f 
      JOIN users u ON f.user_id = u.id 
      WHERE f.friend_id = ? AND f.status = ?`,
      [userId, 'pending']
    );

    res.json({ success: true, requests });
  } catch (error) {
    console.error('İstekler yüklenemedi:', error);
    res.status(500).json({ success: false, message: 'Sunucu hatası' });
  }
});

// Arkadaşlığı kaldır
router.delete('/:userId/:friendId', async (req, res) => {
  try {
    const { userId, friendId } = req.params;

    await db.query(
      'DELETE FROM friendships WHERE (user_id = ? AND friend_id = ?) OR (user_id = ? AND friend_id = ?)',
      [userId, friendId, friendId, userId]
    );

    res.json({ success: true, message: 'Arkadaş silindi' });
  } catch (error) {
    console.error('Arkadaş silme hatası:', error);
    res.status(500).json({ success: false, message: 'Sunucu hatası' });
  }
});

module.exports = router;

const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { v4: uuidv4 } = require('uuid');

// Grup daveti gönder
router.post('/send', async (req, res) => {
  try {
    const { fromUserId, toUserId, groupId, groupName } = req.body;

    // Bugün kaç davet gönderilmiş?
    const today = new Date().toISOString().split('T')[0];
    const [todayInvites] = await db.query(
      'SELECT COUNT(*) as count FROM group_invitations WHERE from_user_id = ? AND to_user_id = ? AND DATE(created_at) = ?',
      [fromUserId, toUserId, today]
    );

    if (todayInvites[0].count >= 3) {
      return res.status(400).json({ 
        success: false, 
        message: 'Bu kullanıcıya bugün en fazla 3 davet gönderebilirsiniz' 
      });
    }

    const invitationId = uuidv4();

    await db.query(
      'INSERT INTO group_invitations (id, from_user_id, to_user_id, group_id, group_name) VALUES (?, ?, ?, ?, ?)',
      [invitationId, fromUserId, toUserId, groupId, groupName]
    );

    res.json({ success: true, message: 'Davet gönderildi' });
  } catch (error) {
    console.error('Davet gönderme hatası:', error);
    res.status(500).json({ success: false, message: 'Sunucu hatası' });
  }
});

// Daveti kabul et
router.post('/accept', async (req, res) => {
  try {
    const { invitationId, userId } = req.body;

    const [invitations] = await db.query(
      'SELECT * FROM group_invitations WHERE id = ?',
      [invitationId]
    );

    if (invitations.length === 0) {
      return res.status(404).json({ success: false, message: 'Davet bulunamadı' });
    }

    const invitation = invitations[0];

    await db.query(
      'UPDATE group_invitations SET status = ? WHERE id = ?',
      ['accepted', invitationId]
    );

    res.json({ 
      success: true, 
      message: 'Davet kabul edildi',
      groupId: invitation.group_id 
    });
  } catch (error) {
    console.error('Davet kabul hatası:', error);
    res.status(500).json({ success: false, message: 'Sunucu hatası' });
  }
});

// Daveti reddet
router.post('/reject', async (req, res) => {
  try {
    const { invitationId } = req.body;

    await db.query(
      'DELETE FROM group_invitations WHERE id = ?',
      [invitationId]
    );

    res.json({ success: true, message: 'Davet reddedildi' });
  } catch (error) {
    console.error('Davet reddetme hatası:', error);
    res.status(500).json({ success: false, message: 'Sunucu hatası' });
  }
});

// Bekleyen davetler
router.get('/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    const [invitations] = await db.query(
      `SELECT gi.*, u.username as from_username 
      FROM group_invitations gi 
      JOIN users u ON gi.from_user_id = u.id 
      WHERE gi.to_user_id = ? AND gi.status = ?`,
      [userId, 'pending']
    );

    res.json({ success: true, invitations });
  } catch (error) {
    console.error('Davetler yüklenemedi:', error);
    res.status(500).json({ success: false, message: 'Sunucu hatası' });
  }
});

module.exports = router;

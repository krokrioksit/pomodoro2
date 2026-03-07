const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { v4: uuidv4 } = require('uuid');

// Grup oluştur
router.post('/create', async (req, res) => {
  try {
    const { name, description, maxMembers, createdBy, creatorName } = req.body;

    const groupId = uuidv4();

    await db.query(
      'INSERT INTO groups (id, name, description, max_members, created_by, creator_name) VALUES (?, ?, ?, ?, ?, ?)',
      [groupId, name, description, maxMembers, createdBy, creatorName]
    );

    // Oluşturan kişiyi otomatik üye yap
    await db.query(
      'INSERT INTO group_memberships (user_id, group_id) VALUES (?, ?)',
      [createdBy, groupId]
    );

    res.json({ success: true, groupId, message: 'Grup oluşturuldu' });
  } catch (error) {
    console.error('Grup oluşturma hatası:', error);
    res.status(500).json({ success: false, message: 'Sunucu hatası' });
  }
});

// Tüm grupları getir
router.get('/all', async (req, res) => {
  try {
    const [groups] = await db.query(
      `SELECT g.*, COUNT(gm.user_id) as members 
      FROM groups g 
      LEFT JOIN group_memberships gm ON g.id = gm.group_id 
      GROUP BY g.id 
      ORDER BY g.created_at DESC`
    );

    res.json({ success: true, groups });
  } catch (error) {
    console.error('Gruplar yüklenemedi:', error);
    res.status(500).json({ success: false, message: 'Sunucu hatası' });
  }
});

// Grup detayı
router.get('/:groupId', async (req, res) => {
  try {
    const { groupId } = req.params;

    const [groups] = await db.query(
      `SELECT g.*, COUNT(gm.user_id) as members 
      FROM groups g 
      LEFT JOIN group_memberships gm ON g.id = gm.group_id 
      WHERE g.id = ? 
      GROUP BY g.id`,
      [groupId]
    );

    if (groups.length === 0) {
      return res.status(404).json({ success: false, message: 'Grup bulunamadı' });
    }

    res.json({ success: true, group: groups[0] });
  } catch (error) {
    console.error('Grup detayı hatası:', error);
    res.status(500).json({ success: false, message: 'Sunucu hatası' });
  }
});

// Gruba katıl
router.post('/join', async (req, res) => {
  try {
    const { userId, groupId } = req.body;

    // Kullanıcı zaten üye mi?
    const [existing] = await db.query(
      'SELECT * FROM group_memberships WHERE user_id = ? AND group_id = ?',
      [userId, groupId]
    );

    if (existing.length > 0) {
      return res.status(400).json({ success: false, message: 'Zaten bu gruptasınız' });
    }

    // Kullanıcının grup sayısı
    const [userGroups] = await db.query(
      'SELECT COUNT(*) as count FROM group_memberships WHERE user_id = ?',
      [userId]
    );

    if (userGroups[0].count >= 5) {
      return res.status(400).json({ success: false, message: 'En fazla 5 grupta bulunabilirsiniz' });
    }

    await db.query(
      'INSERT INTO group_memberships (user_id, group_id) VALUES (?, ?)',
      [userId, groupId]
    );

    res.json({ success: true, message: 'Gruba katıldınız' });
  } catch (error) {
    console.error('Gruba katılma hatası:', error);
    res.status(500).json({ success: false, message: 'Sunucu hatası' });
  }
});

// Gruptan ayrıl
router.post('/leave', async (req, res) => {
  try {
    const { userId, groupId } = req.body;

    await db.query(
      'DELETE FROM group_memberships WHERE user_id = ? AND group_id = ?',
      [userId, groupId]
    );

    res.json({ success: true, message: 'Gruptan ayrıldınız' });
  } catch (error) {
    console.error('Gruptan ayrılma hatası:', error);
    res.status(500).json({ success: false, message: 'Sunucu hatası' });
  }
});

// Kullanıcının grupları
router.get('/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    const [groups] = await db.query(
      `SELECT g.*, COUNT(gm2.user_id) as members 
      FROM group_memberships gm 
      JOIN groups g ON gm.group_id = g.id 
      LEFT JOIN group_memberships gm2 ON g.id = gm2.group_id 
      WHERE gm.user_id = ? 
      GROUP BY g.id`,
      [userId]
    );

    res.json({ success: true, groups });
  } catch (error) {
    console.error('Kullanıcı grupları hatası:', error);
    res.status(500).json({ success: false, message: 'Sunucu hatası' });
  }
});

// Grup üyeleri
router.get('/:groupId/members', async (req, res) => {
  try {
    const { groupId } = req.params;

    const [members] = await db.query(
      `SELECT u.id, u.username, gm.joined_at 
      FROM group_memberships gm 
      JOIN users u ON gm.user_id = u.id 
      WHERE gm.group_id = ?`,
      [groupId]
    );

    res.json({ success: true, members });
  } catch (error) {
    console.error('Grup üyeleri hatası:', error);
    res.status(500).json({ success: false, message: 'Sunucu hatası' });
  }
});

// Grup sil (admin)
router.delete('/:groupId', async (req, res) => {
  try {
    const { groupId } = req.params;

    await db.query('DELETE FROM groups WHERE id = ?', [groupId]);

    res.json({ success: true, message: 'Grup silindi' });
  } catch (error) {
    console.error('Grup silme hatası:', error);
    res.status(500).json({ success: false, message: 'Sunucu hatası' });
  }
});

module.exports = router;

const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../config/database');
const { v4: uuidv4 } = require('uuid');

// Kayıt
router.post('/register', async (req, res) => {
  try {
    const { email, password, username, kvkkAccepted } = req.body;

    // Email kontrolü
    console.log('Kayıt denemesi:', { email, username });
    const [existingUsers] = await db.query(
      'SELECT id FROM users WHERE email = ? OR username = ?',
      [email, username]
    );
    console.log('Mevcut kullanıcılar:', existingUsers);

    if (existingUsers.length > 0) {
      console.log('Kayıt reddedildi: email veya kullanıcı adı zaten var', { email, username });
      return res.status(400).json({ 
        success: false, 
        message: 'Bu email veya kullanıcı adı zaten kullanılıyor',
        debug: { email, username, existingUsers }
      });
    }

    // Şifre hash
    const hashedPassword = await bcrypt.hash(password, 10);
    const userId = uuidv4();

    // Kullanıcı oluştur
    await db.query(
      'INSERT INTO users (id, email, password, username) VALUES (?, ?, ?, ?)',
      [userId, email, hashedPassword, username]
    );

      // Kayıt sonrası log
      console.log('Yeni kullanıcı kaydedildi:', { userId, email, username });
    // Varsayılan ayarlar oluştur
    await db.query(
      'INSERT INTO user_settings (user_id) VALUES (?)',
      [userId]
    );

    // Varsayılan streak oluştur
    await db.query(
      'INSERT INTO streaks (user_id) VALUES (?)',
      [userId]
    );

    // JWT token oluştur
    const token = jwt.sign({ userId, email, username }, process.env.JWT_SECRET, {
      expiresIn: '30d'
    });

    res.json({
      success: true,
      user: { id: userId, email, username },
      token
    });
  } catch (error) {
    console.error('Kayıt hatası:', error);
    res.status(500).json({ success: false, message: 'Sunucu hatası', error: error.message });
  }
});

// Giriş
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const [users] = await db.query(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );

    if (users.length === 0) {
      console.error('Login hata: Kullanıcı bulunamadı', { email });
      return res.status(401).json({ 
        success: false, 
        message: 'Email veya şifre hatalı',
        error: 'Kullanıcı bulunamadı',
        email
      });
    }

    const user = users[0];
    const isValidPassword = await bcrypt.compare(password, user.password);

    if (!isValidPassword) {
      console.error('Login hata: Şifre eşleşmedi', { email, password, hash: user.password });
      return res.status(401).json({ 
        success: false, 
        message: 'Email veya şifre hatalı',
        error: 'Şifre eşleşmedi',
        email,
        password,
        hash: user.password
      });
    }

    const token = jwt.sign(
      { userId: user.id, email: user.email, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: '30d' }
    );

    res.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        username: user.username,
        bio: user.bio
      },
      token
    });
  } catch (error) {
    console.error('Giriş hatası:', error);
    res.status(500).json({ success: false, message: 'Sunucu hatası' });
  }
});

// Profil güncelleme
router.put('/profile', async (req, res) => {
  try {
    const { userId, bio } = req.body;

    await db.query(
      'UPDATE users SET bio = ? WHERE id = ?',
      [bio, userId]
    );

    res.json({ success: true, message: 'Profil güncellendi' });
  } catch (error) {
    console.error('Profil güncelleme hatası:', error);
    res.status(500).json({ success: false, message: 'Sunucu hatası' });
  }
});

// Kullanıcı arama
router.get('/search', async (req, res) => {
  try {
    const { query } = req.query;

    const [users] = await db.query(
      'SELECT id, username, bio FROM users WHERE username LIKE ? OR email LIKE ? LIMIT 20',
      [`%${query}%`, `%${query}%`]
    );

    res.json({ success: true, users });
  } catch (error) {
    console.error('Arama hatası:', error);
    res.status(500).json({ success: false, message: 'Sunucu hatası' });
  }
});

// Kullanıcı bilgisi
router.get('/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    const [users] = await db.query(
      'SELECT id, username, bio, created_at FROM users WHERE id = ?',
      [userId]
    );

    if (users.length === 0) {
      return res.status(404).json({ success: false, message: 'Kullanıcı bulunamadı' });
    }

    res.json({ success: true, user: users[0] });
  } catch (error) {
    console.error('Kullanıcı bilgisi hatası:', error);
    res.status(500).json({ success: false, message: 'Sunucu hatası' });
  }
});

// Tüm kullanıcıları getir (admin)
router.get('/all', async (req, res) => {
  try {
    const [users] = await db.query(
      'SELECT id, username, email, bio, created_at FROM users ORDER BY created_at DESC'
    );

    res.json({ success: true, users });
  } catch (error) {
    console.error('Kullanıcılar yüklenemedi:', error);
    res.status(500).json({ success: false, message: 'Sunucu hatası' });
  }
});

module.exports = router;

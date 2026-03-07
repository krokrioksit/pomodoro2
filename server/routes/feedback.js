const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');
const db = require('../config/database');

// E-posta gönderici konfigürasyonu
const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  requireTLS: true,
  auth: {
    user: process.env.EMAIL_USER || 'ahmkgndyn@gmail.com',
    pass: process.env.EMAIL_PASSWORD
  }
});

// Geri bildirim gönder
router.post('/send', async (req, res) => {
  try {
    const { email, message } = req.body;

    if (!email || !message) {
      return res.status(400).json({ 
        success: false, 
        message: 'E-posta ve mesaj alanları zorunludur' 
      });
    }

    // Veritabanına kaydet
    await db.query(
      'INSERT INTO feedbacks (email, message) VALUES (?, ?)',
      [email, message]
    );

    // E-posta gönder
    const mailOptions = {
      from: process.env.EMAIL_USER || 'ahmkgndyn@gmail.com',
      to: 'ahmkgndyn@gmail.com',
      replyTo: email,
      subject: `Pomodoro Uygulamasından Yeni Geri Bildirim - ${email}`,
      html: `
        <h2>Yeni Geri Bildirim Aldınız</h2>
        <p><strong>Gönderen:</strong> ${email}</p>
        <p><strong>Zaman:</strong> ${new Date().toLocaleString('tr-TR')}</p>
        <hr>
        <p><strong>Geri Bildirim:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log('✅ E-posta başarıyla gönderildi:', email);

    res.json({ 
      success: true, 
      message: 'Geri bildiriminiz gönderildi. Teşekkür ederiz!' 
    });
  } catch (error) {
    console.error('❌ Geri bildirim hatası:', error.message);
    
    // Veritabanı kaydı başarılı olsa da e-posta gönderilemezse
    try {
      const { email, message } = req.body;
      await db.query(
        'INSERT INTO feedbacks (email, message) VALUES (?, ?)',
        [email, message]
      );
      
      res.json({ 
        success: true, 
        message: 'Geri bildiriminiz kaydedildi. E-posta gönderilemedi ancak ileteşim kuracağız.' 
      });
    } catch (dbError) {
      console.error('❌ Veritabanı hatası:', dbError.message);
      res.status(500).json({ 
        success: false, 
        message: 'Geri bildirim gönderilemedi. Lütfen daha sonra tekrar deneyin.' 
      });
    }
  }
});

// Tüm geri bildirimleri getir (admin)
router.get('/all', async (req, res) => {
  try {
    const [feedbacks] = await db.query(
      'SELECT * FROM feedbacks ORDER BY created_at DESC'
    );

    res.json({ success: true, feedbacks });
  } catch (error) {
    console.error('Geri bildirimler yüklenemedi:', error);
    res.status(500).json({ success: false, message: 'Sunucu hatası' });
  }
});

module.exports = router;

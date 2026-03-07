# Geri Bildirim Sistemi

## 📧 Email Adresi
Tüm geri bildirimler **ahmkgndyn@gmail.com** adresine gönderilir.

## 🎯 Özellikler

### Kullanıcı Tarafı
- ✅ Ana ekranda "💬 Geri Bildirim" butonu
- ✅ Konu ve mesaj alanları
- ✅ Karakter sayacı (max 1000 karakter)
- ✅ Kullanıcı bilgileri otomatik eklenir
- ✅ Mailto link ile email uygulaması açılır

### Email İçeriği
Gönderilen email şu bilgileri içerir:
```
Kullanıcı: [username]
Email: [user_email]
Konu: [subject]

Mesaj:
[message]

---
Gönderim Tarihi: [tarih ve saat]
```

## 📱 Kullanım

1. Ana ekranda "💬 Geri Bildirim" butonuna tıklayın
2. Konu başlığı girin (örn: "Özellik önerisi", "Hata bildirimi")
3. Mesajınızı yazın (max 1000 karakter)
4. "📧 Gönder" butonuna tıklayın
5. Email uygulamanız otomatik açılır
6. Email'i gönderin

## 🎨 Tasarım

- **Renk Şeması:** Uygulamanın genel temasıyla uyumlu
- **Buton Rengi:** Kırmızı border ile vurgulu (#e94560)
- **Form Alanları:** Koyu tema (#16213e)
- **Responsive:** Tüm ekran boyutlarında çalışır

## 💡 İpuçları Kutusu

Kullanıcılara şu ipuçları gösterilir:
- Hata bildirirken ekran görüntüsü ekleyebilirsiniz
- Özellik önerilerinizi detaylı açıklayın
- Geri bildirimleriniz 24 saat içinde değerlendirilir

## 🔧 Teknik Detaylar

### Dosyalar
- `src/screens/FeedbackScreen.js` - Ana feedback ekranı
- `src/screens/HomeScreen.js` - Feedback butonu eklendi
- `src/App.js` - Navigation'a eklendi

### Bağımlılıklar
- React Native
- React Navigation
- authService (kullanıcı bilgileri için)

### Email Gönderimi
- **Yöntem:** Mailto link
- **Platform:** Web ve mobil destekli
- **Güvenlik:** Kullanıcı email uygulamasından gönderir

## 📊 Veri Akışı

```
Kullanıcı Form Doldurur
    ↓
Validasyon (konu ve mesaj dolu mu?)
    ↓
Kullanıcı bilgileri alınır (authService)
    ↓
Email içeriği oluşturulur
    ↓
Mailto link oluşturulur
    ↓
Email uygulaması açılır
    ↓
Kullanıcı email'i gönderir
```

## 🎯 Geri Bildirim Kategorileri

Kullanıcılar şu konularda geri bildirim gönderebilir:
- 🐛 Hata bildirimi
- 💡 Özellik önerisi
- 📝 Genel görüş
- ❓ Soru
- 🎨 Tasarım önerisi
- ⚡ Performans sorunu

## 📧 Email Formatı

**Konu:** `[Pomodoro Feedback] {user_subject}`

**Gövde:**
```
Kullanıcı: testuser
Email: test@test.com
Konu: Özellik önerisi

Mesaj:
Uygulama harika ama şu özellik eklenebilir...

---
Gönderim Tarihi: 01.03.2026 14:30:45
```

## 🔒 Güvenlik

- Email adresleri şifrelenmez (mailto kullanıldığı için)
- Kullanıcı bilgileri sadece gönderen tarafından görülür
- Spam koruması yok (kullanıcı kendi email'inden gönderir)

## 🚀 Gelecek Geliştirmeler

- [ ] Backend API ile email gönderimi
- [ ] Dosya ekleme (ekran görüntüsü)
- [ ] Kategori seçimi (dropdown)
- [ ] Geri bildirim geçmişi
- [ ] Admin panelinde geri bildirim yönetimi
- [ ] Otomatik yanıt sistemi
- [ ] Rating sistemi (1-5 yıldız)

## 📝 Notlar

- Mailto link bazı tarayıcılarda popup blocker tarafından engellenebilir
- Kullanıcının email uygulaması yapılandırılmış olmalı
- Web'de çalışır, mobilde de çalışır
- Offline durumda çalışmaz (email gönderimi için internet gerekli)

## ✅ Test Senaryoları

1. **Başarılı Gönderim**
   - Konu ve mesaj doldur
   - Gönder butonuna tıkla
   - Email uygulaması açılır
   - Email gönderilir

2. **Boş Form**
   - Gönder butonuna tıkla
   - "Lütfen konu ve mesaj alanlarını doldurun" uyarısı

3. **Karakter Limiti**
   - 1000 karakterden fazla yaz
   - Karakter sayacı kırmızı olur
   - Daha fazla yazılamaz

4. **Anonim Kullanıcı**
   - Çıkış yap
   - Feedback gönder
   - "Anonim" olarak gönderilir

## 🎉 Sonuç

Feedback sistemi başarıyla kuruldu! Kullanıcılar artık kolayca geri bildirim gönderebilir.

**Email:** ahmkgndyn@gmail.com

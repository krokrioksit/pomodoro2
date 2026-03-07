# Pomodoro Uygulaması - MySQL Veritabanı Entegrasyonu

## 🎉 Hoş Geldiniz!

Pomodoro uygulamanız artık AsyncStorage yerine MySQL veritabanı kullanıyor. Bu, daha güvenli, daha hızlı ve daha ölçeklenebilir bir sistem demek!

## 📚 Dokümantasyon

### Başlangıç Rehberleri
1. **[BASLANGIC_REHBERI.md](BASLANGIC_REHBERI.md)** - İlk kurulum için buradan başlayın! ⭐
2. **[MYSQL_KURULUM.md](MYSQL_KURULUM.md)** - MySQL kurulum detayları
3. **[ARCHITECTURE.md](ARCHITECTURE.md)** - Sistem mimarisi ve veri akışı

### Teknik Dokümantasyon
4. **[API_REFERENCE.md](API_REFERENCE.md)** - Tüm API endpoint'lerin listesi
5. **[MYSQL_MIGRATION_SUMMARY.md](MYSQL_MIGRATION_SUMMARY.md)** - Migration özeti
6. **[TAMAMLANAN_ISLER.md](TAMAMLANAN_ISLER.md)** - Yapılan değişiklikler

## 🚀 Hızlı Başlangıç

### 1. MySQL Kurulumu
```bash
# XAMPP indirin ve kurun (önerilen)
# https://www.apachefriends.org/
```

### 2. Veritabanı Oluşturma
```bash
# phpMyAdmin'de SQL sekmesine gidin
# server/database.sql dosyasının içeriğini yapıştırın
# "Go" butonuna tıklayın
```

### 3. Yapılandırma
`server/.env` dosyasını düzenleyin:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=          # XAMPP için boş bırakın
DB_NAME=pomodoro_app
```

### 4. Sunucuyu Başlatma
```bash
cd server
npm install
node index.js
```

### 5. Uygulamayı Başlatma
```bash
npm start
```

## ✨ Yeni Özellikler

### Güvenlik
- 🔐 JWT token kimlik doğrulama
- 🔒 bcrypt ile şifre hash'leme
- 🛡️ SQL injection koruması
- 🚪 CORS yapılandırması

### Performans
- ⚡ Connection pooling
- 📊 İndekslenmiş sorgular
- 🔄 Optimize edilmiş JOIN'ler
- 💾 Efficient data storage

### Özellikler
- ✅ Kullanıcı kaydı ve girişi
- ✅ Profil yönetimi
- ✅ Pomodoro takibi
- ✅ Streak sistemi
- ✅ Grup yönetimi
- ✅ Arkadaşlık sistemi
- ✅ Grup davetleri
- ✅ İstatistikler
- ✅ Ayarlar

## 📊 Sistem Mimarisi

```
React Native App
       ↓
   API Service
       ↓
Express.js Server (Port 3001)
       ↓
MySQL Database (pomodoro_app)
```

## 🗄️ Veritabanı Tabloları

- `users` - Kullanıcı bilgileri
- `groups` - Grup bilgileri
- `pomodoro_history` - Pomodoro geçmişi
- `streaks` - Streak bilgileri
- `friendships` - Arkadaşlık ilişkileri
- `group_invitations` - Grup davetleri
- `rankings` - Sıralama ve rozetler
- `user_settings` - Kullanıcı ayarları
- Ve daha fazlası...

## 🔌 API Endpoints

### Auth
- `POST /api/auth/register` - Kayıt ol
- `POST /api/auth/login` - Giriş yap
- `PUT /api/auth/profile` - Profil güncelle
- `GET /api/auth/search` - Kullanıcı ara

### Pomodoro
- `POST /api/pomodoro/save` - Pomodoro kaydet
- `GET /api/pomodoro/history/:userId` - Geçmiş
- `GET /api/pomodoro/statistics/:userId` - İstatistikler

### Groups
- `POST /api/groups/create` - Grup oluştur
- `GET /api/groups/all` - Tüm gruplar
- `POST /api/groups/join` - Gruba katıl
- `POST /api/groups/leave` - Gruptan ayrıl

### Streak
- `POST /api/streak/update` - Streak güncelle
- `GET /api/streak/:userId` - Streak bilgisi

### Friends
- `POST /api/friends/request` - Arkadaşlık isteği
- `POST /api/friends/accept` - İsteği kabul et
- `GET /api/friends/:userId` - Arkadaşlar

### Invitations
- `POST /api/invitations/send` - Davet gönder
- `POST /api/invitations/accept` - Daveti kabul et
- `GET /api/invitations/:userId` - Davetler

Tüm endpoint'ler için: [API_REFERENCE.md](API_REFERENCE.md)

## 🛠️ Teknolojiler

### Backend
- Node.js
- Express.js
- MySQL (mysql2)
- JWT (jsonwebtoken)
- bcrypt
- Socket.io

### Frontend
- React Native
- Expo
- AsyncStorage (token için)
- Fetch API

## 📁 Proje Yapısı

```
pomodoro/
├── src/                    # Frontend
│   ├── screens/           # Ekranlar
│   ├── services/          # Servisler
│   ├── components/        # Bileşenler
│   └── config/            # Yapılandırma
│
├── server/                # Backend
│   ├── routes/           # API route'ları
│   ├── config/           # Veritabanı config
│   ├── database.sql      # Veritabanı şeması
│   └── index.js          # Ana sunucu
│
└── docs/                 # Dokümantasyon
    ├── BASLANGIC_REHBERI.md
    ├── API_REFERENCE.md
    └── ...
```

## 🧪 Test Etme

### Sunucu Testi
```bash
curl http://localhost:3001/api/health
```

Beklenen yanıt:
```json
{
  "status": "OK",
  "message": "Sunucu çalışıyor"
}
```

### Kayıt Testi
```bash
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"123456","username":"testuser"}'
```

## 🐛 Sorun Giderme

### MySQL Bağlantı Hatası
- MySQL servisinin çalıştığından emin olun
- `.env` dosyasındaki bilgileri kontrol edin
- Port 3306'nın açık olduğunu kontrol edin

### Port 3001 Kullanımda
- Başka bir sunucu çalışıyor olabilir
- `Ctrl+C` ile durdurun
- Veya `.env` dosyasında farklı port kullanın

### Tablo Bulunamadı
- `database.sql` dosyasının tamamen çalıştırıldığından emin olun
- phpMyAdmin'de tabloları kontrol edin

Daha fazla bilgi: [BASLANGIC_REHBERI.md](BASLANGIC_REHBERI.md)

## 📈 Performans

- **Connection Pool:** 10 eşzamanlı bağlantı
- **Query Optimization:** İndekslenmiş sorgular
- **Efficient Joins:** Optimize edilmiş ilişkiler
- **Prepared Statements:** SQL injection koruması + performans

## 🔐 Güvenlik

- Şifreler bcrypt ile hash'lenir (10 rounds)
- JWT token'lar 30 gün geçerli
- SQL injection koruması (prepared statements)
- CORS yapılandırması
- Input validation

## 🎯 Sonraki Adımlar

### Yapılacaklar
- [ ] Ranking sistemi API entegrasyonu
- [ ] Admin panel API entegrasyonu
- [ ] Veri taşıma aracı
- [ ] Offline mode
- [ ] Cache sistemi (Redis)
- [ ] Email doğrulama
- [ ] Rate limiting

### Gelecek Özellikler
- [ ] Profil fotoğrafı
- [ ] Bildirim sistemi
- [ ] Sosyal özellikler
- [ ] Leaderboard
- [ ] Achievements

## 📞 Destek

Sorularınız için dokümantasyon dosyalarına bakın:
- Kurulum: [BASLANGIC_REHBERI.md](BASLANGIC_REHBERI.md)
- API: [API_REFERENCE.md](API_REFERENCE.md)
- Mimari: [ARCHITECTURE.md](ARCHITECTURE.md)

## 📝 Notlar

- İlk kurulumda admin kullanıcısı otomatik oluşturulur
  - Email: admin@pomodoro.com
  - Şifre: admin123
  
- AsyncStorage sadece token ve currentUser için kullanılıyor
- Tüm diğer veriler MySQL'de saklanıyor
- Offline mode henüz desteklenmiyor

## 🎓 Öğrenme Kaynakları

- [Express.js Dokümantasyonu](https://expressjs.com/)
- [MySQL Dokümantasyonu](https://dev.mysql.com/doc/)
- [JWT Dokümantasyonu](https://jwt.io/)
- [React Native Dokümantasyonu](https://reactnative.dev/)

## 🤝 Katkıda Bulunma

Bu proje aktif geliştirme aşamasında. Önerileriniz ve katkılarınız değerlidir!

## 📄 Lisans

Bu proje eğitim amaçlı geliştirilmiştir.

## 🎉 Teşekkürler

MySQL entegrasyonunu kullandığınız için teşekkürler! Keyifli kodlamalar! 🍅

---

**Son Güncelleme:** 1 Mart 2026
**Versiyon:** 2.0.0 (MySQL Migration)

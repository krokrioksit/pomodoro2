# MySQL Migration Özeti

## Yapılan Değişiklikler

### Backend (Server)

#### Yeni Dosyalar:
1. `server/config/database.js` - MySQL bağlantı havuzu
2. `server/routes/auth.js` - Kullanıcı kimlik doğrulama API'leri
3. `server/routes/pomodoro.js` - Pomodoro geçmişi ve istatistik API'leri
4. `server/routes/groups.js` - Grup yönetimi API'leri
5. `server/routes/streak.js` - Streak (seri) yönetimi API'leri
6. `server/routes/friends.js` - Arkadaşlık sistemi API'leri
7. `server/routes/invitations.js` - Grup davetleri API'leri
8. `server/routes/settings.js` - Kullanıcı ayarları API'leri

#### Güncellenen Dosyalar:
- `server/index.js` - API route'ları eklendi
- `server/.env` - MySQL ve JWT yapılandırması eklendi
- `server/database.sql` - Tam veritabanı şeması

#### Yeni Bağımlılıklar:
```json
{
  "mysql2": "^3.x.x",
  "bcrypt": "^5.x.x",
  "jsonwebtoken": "^9.x.x",
  "uuid": "^9.x.x"
}
```

### Frontend (React Native)

#### Yeni Dosyalar:
1. `src/services/apiService.js` - Merkezi API istek servisi

#### Güncellenen Dosyalar:
1. `src/services/authService.js` - API çağrıları kullanıyor
2. `src/services/storageService.js` - API çağrıları kullanıyor
3. `src/services/groupDataService.js` - API çağrıları kullanıyor
4. `src/services/streakService.js` - API çağrıları kullanıyor
5. `src/services/friendService.js` - API çağrıları kullanıyor
6. `src/services/invitationService.js` - API çağrıları kullanıyor

## API Endpoints

### Auth (`/api/auth`)
- `POST /register` - Yeni kullanıcı kaydı
- `POST /login` - Kullanıcı girişi
- `PUT /profile` - Profil güncelleme
- `GET /search?query=` - Kullanıcı arama
- `GET /user/:userId` - Kullanıcı bilgisi
- `GET /all` - Tüm kullanıcılar (admin)

### Pomodoro (`/api/pomodoro`)
- `POST /save` - Pomodoro kaydet
- `GET /history/:userId` - Kullanıcı geçmişi
- `GET /statistics/:userId` - İstatistikler
- `GET /all` - Tüm geçmiş (admin)

### Groups (`/api/groups`)
- `POST /create` - Grup oluştur
- `GET /all` - Tüm gruplar
- `GET /:groupId` - Grup detayı
- `POST /join` - Gruba katıl
- `POST /leave` - Gruptan ayrıl
- `GET /user/:userId` - Kullanıcının grupları
- `GET /:groupId/members` - Grup üyeleri
- `DELETE /:groupId` - Grup sil (admin)

### Streak (`/api/streak`)
- `POST /update` - Streak güncelle
- `GET /:userId` - Streak bilgisi

### Friends (`/api/friends`)
- `POST /request` - Arkadaşlık isteği gönder
- `POST /accept` - İsteği kabul et
- `POST /reject` - İsteği reddet
- `GET /:userId` - Arkadaşlar
- `GET /requests/:userId` - Bekleyen istekler
- `DELETE /:userId/:friendId` - Arkadaşlığı kaldır

### Invitations (`/api/invitations`)
- `POST /send` - Grup daveti gönder
- `POST /accept` - Daveti kabul et
- `POST /reject` - Daveti reddet
- `GET /:userId` - Bekleyen davetler

### Settings (`/api/settings`)
- `GET /:userId` - Ayarları getir
- `PUT /:userId` - Ayarları güncelle

## Veritabanı Tabloları

1. `users` - Kullanıcı bilgileri
2. `groups` - Grup bilgileri
3. `group_memberships` - Grup üyelikleri
4. `pomodoro_history` - Pomodoro geçmişi
5. `streaks` - Streak bilgileri
6. `streak_dates` - Tamamlanan günler
7. `friendships` - Arkadaşlık ilişkileri
8. `group_invitations` - Grup davetleri
9. `rankings` - Sıralama ve rozetler
10. `user_settings` - Kullanıcı ayarları
11. `notifications` - Bildirimler

## Özellikler

### Güvenlik
- Şifreler bcrypt ile hash'lenir
- JWT token tabanlı kimlik doğrulama
- SQL injection koruması (prepared statements)
- CORS yapılandırması

### Performans
- Connection pooling (10 bağlantı)
- İndekslenmiş sorgular
- Optimize edilmiş JOIN'ler

### Veri Bütünlüğü
- Foreign key constraints
- Unique constraints
- Cascade delete
- Triggers (grup üye sayısı otomatik güncelleme)

## Sonraki Adımlar

### Tamamlanması Gerekenler:
1. ✅ Backend API route'ları
2. ✅ Frontend service güncellemeleri
3. ⏳ Ranking sistemi API entegrasyonu
4. ⏳ Admin panel API entegrasyonu
5. ⏳ Veri taşıma (migration) aracı
6. ⏳ Test ve hata düzeltme

### Gelecek Geliştirmeler:
- Redis cache entegrasyonu
- WebSocket ile real-time güncellemeler
- Dosya yükleme (profil fotoğrafı)
- Email doğrulama
- Şifre sıfırlama
- Rate limiting
- API dokümantasyonu (Swagger)

## Kullanım

### Sunucuyu Başlatma:
```bash
cd server
npm install
node index.js
```

### Uygulamayı Çalıştırma:
```bash
npm start
```

## Notlar

- AsyncStorage hala kullanılıyor (currentUser ve authToken için)
- Tüm diğer veriler MySQL'de saklanıyor
- Offline çalışma henüz desteklenmiyor
- API hataları console'da loglanıyor

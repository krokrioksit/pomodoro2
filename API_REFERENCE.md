# API Reference - Hızlı Başvuru

## Base URL
```
http://192.168.1.100:3001/api
```

## Authentication
Tüm korumalı endpoint'ler için header:
```
Authorization: Bearer <JWT_TOKEN>
```

---

## 🔐 Auth Endpoints

### Kayıt Ol
```http
POST /auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "123456",
  "username": "kullanici",
  "kvkkAccepted": true
}

Response:
{
  "success": true,
  "user": { "id": "...", "email": "...", "username": "..." },
  "token": "eyJhbGc..."
}
```

### Giriş Yap
```http
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "123456"
}

Response:
{
  "success": true,
  "user": { "id": "...", "email": "...", "username": "...", "bio": "..." },
  "token": "eyJhbGc..."
}
```

### Profil Güncelle
```http
PUT /auth/profile
Content-Type: application/json

{
  "userId": "user-id",
  "bio": "Yeni bio metni"
}
```

### Kullanıcı Ara
```http
GET /auth/search?query=ahmet
```

### Kullanıcı Bilgisi
```http
GET /auth/user/:userId
```

---

## 🍅 Pomodoro Endpoints

### Pomodoro Kaydet
```http
POST /pomodoro/save
Content-Type: application/json

{
  "userId": "user-id",
  "template": "Classic 25/5/15",
  "duration": 25,
  "completed": true,
  "partial": false
}
```

### Geçmiş
```http
GET /pomodoro/history/:userId
```

### İstatistikler
```http
GET /pomodoro/statistics/:userId

Response:
{
  "success": true,
  "statistics": {
    "completedPomodoros": 10,
    "totalMinutes": 250,
    "todayCount": 2
  }
}
```

---

## 👥 Group Endpoints

### Grup Oluştur
```http
POST /groups/create
Content-Type: application/json

{
  "name": "Çalışma Grubu",
  "description": "Birlikte çalışalım",
  "maxMembers": 10,
  "createdBy": "user-id",
  "creatorName": "Ahmet"
}

Response:
{
  "success": true,
  "groupId": "group-id",
  "message": "Grup oluşturuldu"
}
```

### Tüm Gruplar
```http
GET /groups/all

Response:
{
  "success": true,
  "groups": [
    {
      "id": "...",
      "name": "...",
      "description": "...",
      "members": 5,
      "max_members": 10
    }
  ]
}
```

### Gruba Katıl
```http
POST /groups/join
Content-Type: application/json

{
  "userId": "user-id",
  "groupId": "group-id"
}
```

### Gruptan Ayrıl
```http
POST /groups/leave
Content-Type: application/json

{
  "userId": "user-id",
  "groupId": "group-id"
}
```

### Kullanıcının Grupları
```http
GET /groups/user/:userId
```

### Grup Üyeleri
```http
GET /groups/:groupId/members
```

---

## 🔥 Streak Endpoints

### Streak Güncelle
```http
POST /streak/update
Content-Type: application/json

{
  "userId": "user-id"
}

Response:
{
  "success": true,
  "currentStreak": 5,
  "longestStreak": 10,
  "totalDays": 25
}
```

### Streak Bilgisi
```http
GET /streak/:userId

Response:
{
  "success": true,
  "streak": {
    "currentStreak": 5,
    "longestStreak": 10,
    "totalDays": 25,
    "completedToday": true
  }
}
```

---

## 👫 Friend Endpoints

### Arkadaşlık İsteği Gönder
```http
POST /friends/request
Content-Type: application/json

{
  "fromUserId": "user-id-1",
  "toUserId": "user-id-2"
}
```

### İsteği Kabul Et
```http
POST /friends/accept
Content-Type: application/json

{
  "userId": "user-id",
  "friendId": "friend-id"
}
```

### İsteği Reddet
```http
POST /friends/reject
Content-Type: application/json

{
  "userId": "user-id",
  "friendId": "friend-id"
}
```

### Arkadaşlar
```http
GET /friends/:userId

Response:
{
  "success": true,
  "friends": [
    {
      "id": "...",
      "username": "...",
      "bio": "...",
      "created_at": "..."
    }
  ]
}
```

### Bekleyen İstekler
```http
GET /friends/requests/:userId
```

### Arkadaşlığı Kaldır
```http
DELETE /friends/:userId/:friendId
```

---

## 📨 Invitation Endpoints

### Grup Daveti Gönder
```http
POST /invitations/send
Content-Type: application/json

{
  "fromUserId": "user-id",
  "toUserId": "friend-id",
  "groupId": "group-id",
  "groupName": "Çalışma Grubu"
}
```

### Daveti Kabul Et
```http
POST /invitations/accept
Content-Type: application/json

{
  "invitationId": "invitation-id",
  "userId": "user-id"
}

Response:
{
  "success": true,
  "message": "Davet kabul edildi",
  "groupId": "group-id"
}
```

### Daveti Reddet
```http
POST /invitations/reject
Content-Type: application/json

{
  "invitationId": "invitation-id"
}
```

### Bekleyen Davetler
```http
GET /invitations/:userId

Response:
{
  "success": true,
  "invitations": [
    {
      "id": "...",
      "group_name": "...",
      "from_username": "...",
      "created_at": "..."
    }
  ]
}
```

---

## ⚙️ Settings Endpoints

### Ayarları Getir
```http
GET /settings/:userId

Response:
{
  "success": true,
  "settings": {
    "sound_enabled": true,
    "vibration_enabled": true,
    "auto_lock_enabled": true,
    "time_format": "minutes"
  }
}
```

### Ayarları Güncelle
```http
PUT /settings/:userId
Content-Type: application/json

{
  "sound_enabled": true,
  "vibration_enabled": false,
  "auto_lock_enabled": true,
  "time_format": "hours"
}
```

---

## 🏥 Health Check

```http
GET /health

Response:
{
  "status": "OK",
  "message": "Sunucu çalışıyor"
}
```

---

## ❌ Hata Yanıtları

Tüm endpoint'ler hata durumunda şu formatta yanıt verir:

```json
{
  "success": false,
  "message": "Hata mesajı"
}
```

HTTP Status Kodları:
- `200` - Başarılı
- `400` - Geçersiz istek
- `401` - Yetkisiz (giriş gerekli)
- `404` - Bulunamadı
- `500` - Sunucu hatası

---

## 💡 Kullanım Örnekleri

### JavaScript/Fetch
```javascript
const response = await fetch('http://192.168.1.100:3001/api/auth/login', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    email: 'user@example.com',
    password: '123456'
  })
});

const data = await response.json();
console.log(data.token);
```

### React Native
```javascript
import apiService from './services/apiService';

// Giriş yap
const result = await apiService.login('user@example.com', '123456');
if (result.success) {
  console.log('Token:', result.token);
}

// Pomodoro kaydet
await apiService.savePomodoro(userId, 'Classic 25/5/15', 25);
```

---

## 🔒 Güvenlik Notları

1. Token'ları güvenli bir şekilde saklayın (AsyncStorage)
2. HTTPS kullanın (production'da)
3. Token'ları URL'de göndermeyin
4. Hassas bilgileri console.log ile yazdırmayın
5. Rate limiting uygulayın (gelecek güncelleme)

---

## 📚 Daha Fazla Bilgi

- Detaylı kurulum: `BASLANGIC_REHBERI.md`
- MySQL kurulumu: `MYSQL_KURULUM.md`
- Migration özeti: `MYSQL_MIGRATION_SUMMARY.md`
- Veritabanı şeması: `server/database.sql`

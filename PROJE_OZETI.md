# Pomodoro Uygulaması - Proje Özeti

## 📱 Uygulama Hakkında

Bilimsel Pomodoro tekniğine dayalı, sosyal özellikler içeren, güvenli ve kullanıcı dostu bir çalışma takip uygulaması.

## 🎯 Ana Özellikler

### 1. Bilimsel Pomodoro Şablonları
- **Classic (25/5/15)** - Geleneksel Pomodoro
- **Extended (50/10/30)** - Uzun odaklanma
- **Ultradian (90/20/30)** - Doğal ritim döngüsü
- **Short Burst (15/3/10)** - Hızlı görevler

### 2. Akıllı Ekran Kilidi
- ✅ Uygulama içinde serbest gezinme
- ✅ Ekran kilidi (cihaz kapatma) izin verilir
- ⚠️ Başka uygulamaya geçiş: 15 saniye kuralı
- 🔔 10. saniyede uyarı bildirimi

### 3. Sosyal Özellikler
- 👥 Arkadaş sistemi
- 🏢 Grup oluşturma ve katılma (max 5)
- 📨 Grup davetleri (max 3/gün)
- 🏆 Haftalık ranking ve rozetler
- 🔥 Günlük streak sistemi

### 4. Güvenlik
- 🔒 IP tabanlı admin erişimi
- 🔐 Şifre korumalı admin paneli
- ✅ Email validasyonu
- 📜 KVKK onay sistemi

### 5. İstatistikler
- 📊 Tamamlanan pomodoro sayısı
- ⏱️ Toplam çalışma süresi
- 🔥 Streak (seri) takibi
- 📈 Haftalık/toplam puan
- 🎖️ Rozet koleksiyonu

## 🛠️ Teknoloji Stack

- **Frontend:** React Native + Expo
- **Navigation:** React Navigation
- **Storage:** AsyncStorage
- **Backend:** Node.js + Socket.io (grup oturumları)
- **Bildirimler:** expo-notifications
- **Ekran Kilidi:** expo-screen-orientation

## 📂 Proje Yapısı

```
pomodoro-app/
├── src/
│   ├── components/
│   │   ├── StatisticsCard.js
│   │   └── StreakDisplay.js
│   ├── config/
│   │   └── config.js
│   ├── constants/
│   │   └── kvkkText.js
│   ├── data/
│   │   └── pomodoroTemplates.js
│   ├── screens/
│   │   ├── AdminScreen.js
│   │   ├── CreateGroupScreen.js
│   │   ├── FriendsScreen.js
│   │   ├── GroupRankingScreen.js
│   │   ├── GroupSessionScreen.js
│   │   ├── GroupsScreen.js
│   │   ├── HomeScreen.js
│   │   ├── LoginScreen.js
│   │   ├── ProfileScreen.js
│   │   ├── SettingsScreen.js
│   │   ├── TimerScreen.js
│   │   ├── UserProfileScreen.js
│   │   └── UserSearchScreen.js
│   ├── services/
│   │   ├── authService.js
│   │   ├── friendService.js
│   │   ├── groupDataService.js
│   │   ├── groupService.js
│   │   ├── invitationService.js
│   │   ├── notificationService.js
│   │   ├── rankingService.js
│   │   ├── screenLockService.js
│   │   ├── soundService.js
│   │   ├── storageService.js
│   │   └── streakService.js
│   ├── utils/
│   │   └── validation.js
│   └── App.js
├── server/
│   ├── index.js
│   └── package.json
└── assets/
```

## 🔧 Kurulum

### Gereksinimler
- Node.js (v14+)
- npm veya yarn
- Expo CLI

### Adımlar
```bash
# Bağımlılıkları yükle
npm install

# Backend sunucusunu başlat
cd server
npm install
npm start

# Uygulamayı başlat
cd ..
npx expo start
```

## 🎨 Renk Paleti

- **Arka Plan:** #1a1a2e (Koyu Lacivert)
- **Kartlar:** #16213e (Lacivert)
- **Vurgu:** #e94560 (Kırmızı)
- **İkincil:** #0f3460 (Mavi)
- **Başarı:** #4ade80 (Yeşil)
- **Hata:** #ef4444 (Kırmızı)
- **Uyarı:** #f39c12 (Turuncu)

## 📊 Veri Modeli

### User
```javascript
{
  id: string,
  email: string,
  password: string,
  username: string,
  bio: string,
  createdAt: timestamp
}
```

### Group
```javascript
{
  id: string,
  name: string,
  description: string,
  maxMembers: number,
  members: number,
  createdBy: string,
  creatorName: string,
  createdAt: timestamp
}
```

### Pomodoro
```javascript
{
  template: string,
  duration: number,
  completed: boolean,
  partial: boolean,
  timestamp: timestamp
}
```

### Streak
```javascript
{
  currentStreak: number,
  longestStreak: number,
  lastCompletedDate: string,
  completedDates: array,
  totalDays: number
}
```

## 🔐 Güvenlik Özellikleri

1. **IP Kontrolü:** Admin paneli sadece belirli IP'den erişilebilir
2. **Şifre Koruması:** Admin paneli şifre gerektirir
3. **Email Validasyonu:** RFC 5322 uyumlu
4. **KVKK Uyumluluğu:** Kullanıcı onayı gerekli
5. **Veri Şifreleme:** AsyncStorage güvenli depolama

## 📱 Ekranlar

1. **Login** - Giriş/Kayıt
2. **Home** - Ana ekran (şablon seçimi)
3. **Timer** - Pomodoro zamanlayıcı
4. **Groups** - Grup listesi
5. **GroupSession** - Grup oturumu
6. **GroupRanking** - Grup sıralaması
7. **Profile** - Kullanıcı profili
8. **UserSearch** - Kullanıcı arama
9. **UserProfile** - Diğer kullanıcı profili
10. **Settings** - Ayarlar
11. **Admin** - Admin paneli

## 🎯 Kullanıcı Akışı

```
Login → Home → Timer → (Pomodoro Tamamla) → İstatistikler Güncelle
                ↓
              Groups → GroupSession → Grup Pomodoro
                ↓
            UserSearch → UserProfile → Arkadaş Ekle
                ↓
            Profile → Arkadaş Listesi → Gruba Davet Et
```

## 📈 Gelecek Geliştirmeler

- [ ] Backend API entegrasyonu
- [ ] Gerçek zamanlı senkronizasyon
- [ ] Push notification
- [ ] Sosyal medya paylaşımı
- [ ] Tema seçenekleri
- [ ] Çoklu dil desteği
- [ ] Grafik ve analitikler
- [ ] Başarı rozetleri
- [ ] Özel pomodoro şablonları
- [ ] Takvim entegrasyonu

## 👥 Kullanıcı Rolleri

### Normal Kullanıcı
- Pomodoro yapabilir
- Grup oluşturabilir/katılabilir
- Arkadaş ekleyebilir
- İstatistiklerini görebilir

### Admin
- Tüm kullanıcı yetkilerine sahip
- Kullanıcıları görüntüleyebilir
- Grupları yönetebilir
- Verileri silebilir/dışa aktarabilir

## 📞 Destek

Sorun bildirimi veya özellik isteği için:
- GitHub Issues
- Email: [email]

## 📄 Lisans

MIT License

## 🙏 Teşekkürler

Bu projeyi geliştirirken kullanılan açık kaynak kütüphanelere teşekkürler:
- React Native
- Expo
- React Navigation
- Socket.io
- AsyncStorage

---

**Son Güncelleme:** 2026-03-01
**Versiyon:** 1.0.0
**Durum:** ✅ Aktif Geliştirme

# 🚀 FocusFlow Pomodoro - Build ve Deploy Talimatları

## 📱 Uygulama Bilgileri

- **İsim:** FocusFlow - Pomodoro
- **Versiyon:** 1.0.0
- **Platform:** Web, iOS, Android
- **Admin Şifresi:** `admin123`

## 🔐 Admin Paneli

Ana ekranda "🔐 Admin" butonuna tıklayın ve şifre girin: `admin123`

**Özellikler:**
- 👥 Tüm kullanıcıları görüntüleme
- 🏢 Tüm grupları görüntüleme
- 🍅 Pomodoro geçmişini görüntüleme
- 💾 Verileri JSON olarak dışa aktarma
- 🗑️ Tüm verileri silme

## 🌐 Web Deployment (Vercel/Netlify)

### 1. Web Build Oluşturma

```bash
# Bağımlılıkları yükle
npm install

# Web build oluştur
npx expo export:web

# Build dosyaları web-build/ klasöründe oluşur
```

### 2. Vercel'e Deploy

```bash
# Vercel CLI yükle
npm install -g vercel

# Deploy et
vercel --prod

# veya Vercel dashboard'dan web-build klasörünü yükle
```

### 3. Netlify'a Deploy

```bash
# Netlify CLI yükle
npm install -g netlify-cli

# Deploy et
netlify deploy --prod --dir=web-build

# veya Netlify dashboard'dan web-build klasörünü sürükle-bırak
```

## 📱 Mobil Build (EAS Build)

### 1. EAS CLI Kurulumu

```bash
npm install -g eas-cli
eas login
```

### 2. Android APK Build

```bash
# Development build
eas build --platform android --profile development

# Production build
eas build --platform android --profile production

# APK linki email ile gelecek
```

### 3. iOS Build

```bash
# Development build
eas build --platform ios --profile development

# Production build (App Store için)
eas build --platform ios --profile production
```

## 🔗 Link Paylaşımı

### Web Linki
Build tamamlandıktan sonra şu şekilde bir link alacaksınız:
```
https://focusflow-pomodoro.vercel.app
```

### Mobil APK Linki
EAS build tamamlandığında email ile gelecek:
```
https://expo.dev/artifacts/eas/[build-id].apk
```

## 📦 Hızlı Web Deploy (Expo)

En kolay yöntem - Expo'nun kendi hosting'i:

```bash
# Web'e publish et
npx expo export:web
npx serve web-build

# veya
npx expo start --web
```

## 🎨 İkon ve Splash Screen

Mevcut ikonlar:
- `assets/icon.png` - Uygulama ikonu (1024x1024)
- `assets/splash.png` - Açılış ekranı
- `assets/adaptive-icon.png` - Android adaptive icon

Yeni ikon eklemek için:
1. 1024x1024 PNG dosyası hazırlayın
2. `assets/icon.png` dosyasını değiştirin
3. Yeniden build alın

## 🔧 Sunucu (Backend)

Backend sunucusu için:

```bash
cd server
npm install
npm start

# Sunucu http://localhost:3001 üzerinde çalışacak
```

Production için:
- Heroku, Railway, veya Render kullanabilirsiniz
- `server/` klasörünü deploy edin
- Environment variable olarak PORT ekleyin

## 📝 Önemli Notlar

1. **AsyncStorage:** Tüm veriler tarayıcı/cihaz local storage'da saklanır
2. **Admin Şifresi:** Güvenlik için `src/screens/AdminScreen.js` dosyasında şifreyi değiştirin
3. **Server IP:** `src/config/config.js` dosyasında sunucu IP'sini güncelleyin
4. **KVKK Metni:** `src/constants/kvkkText.js` dosyasında KVKK metnini özelleştirin

## 🐛 Sorun Giderme

### Build Hatası
```bash
# Cache temizle
npx expo start -c

# node_modules sil ve yeniden yükle
rm -rf node_modules
npm install
```

### Web Build Çalışmıyor
```bash
# Metro bundler'ı yeniden başlat
npx expo start --web --clear
```

### APK İndirme Sorunu
- EAS build tamamlandığında email kontrol edin
- Expo dashboard'dan build'i indirin: https://expo.dev

## 📊 Test Kullanıcıları

Demo için test kullanıcıları oluşturabilirsiniz:

```javascript
Email: test@test.com
Şifre: test123
Kullanıcı Adı: TestUser
```

## 🎯 Özellikler Özeti

✅ 4 Bilimsel Pomodoro Şablonu
✅ Otomatik Ekran Kilidi (15 saniye kuralı)
✅ Online Grup Çalışma
✅ Haftalık Ranking Sistemi
✅ Rozet Sistemi (Aziz Sancar, Oktay Sinanoğlu, Daron Acemoğlu)
✅ Günlük Streak Takibi
✅ Arkadaş Sistemi
✅ Grup Davetleri
✅ Kısmi Pomodoro Kaydı
✅ Zaman Formatı Seçimi (Saniye/Dakika/Saat)
✅ KVKK Uyumlu
✅ Admin Paneli

## 📞 Destek

Sorun yaşarsanız:
1. Console loglarını kontrol edin (F12)
2. AsyncStorage'ı temizleyin (Admin panelinden)
3. Uygulamayı yeniden başlatın

---

**Hazırlayan:** Kiro AI Assistant
**Tarih:** 22 Şubat 2026
**Versiyon:** 1.0.0

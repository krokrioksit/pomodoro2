# Expo + Node.js 24 Sorunu Çözümü

## 🔴 Sorun

```
Error: ENOENT: no such file or directory, mkdir 
'C:\Users\ahmkg\Desktop\pomodoro\.expo\metro\externals\node:sea'
```

## 🎯 Sebep

Node.js v24.13.0 çok yeni ve Expo henüz tam desteklemiyor.

## ✅ Çözümler

### Çözüm 1: Node.js 20 LTS Kullan (ÖNERİLEN)

1. **Node.js 20 LTS İndir**
   - https://nodejs.org/en/download/
   - "20.x.x LTS" versiyonunu seç
   - Kur

2. **Versiyonu Kontrol Et**
   ```bash
   node --version
   # v20.x.x olmalı
   ```

3. **Uygulamayı Başlat**
   ```bash
   npm start
   ```

### Çözüm 2: NVM Kullan (Gelişmiş)

Node Version Manager ile birden fazla Node.js versiyonu kullan:

1. **NVM Kur**
   - Windows: https://github.com/coreybutler/nvm-windows
   - Mac/Linux: https://github.com/nvm-sh/nvm

2. **Node.js 20 Kur**
   ```bash
   nvm install 20
   nvm use 20
   ```

3. **Uygulamayı Başlat**
   ```bash
   npm start
   ```

### Çözüm 3: Web Build (Geçici)

Expo sorunu çözülene kadar web build kullan:

1. **Web Build Oluştur**
   ```bash
   npx expo build:web
   ```

2. **Web Sunucusu Başlat**
   ```bash
   npx serve web-build
   ```

3. **Tarayıcıda Aç**
   ```
   http://localhost:3000
   ```

### Çözüm 4: Expo Güncelle (Deneysel)

```bash
# Expo'yu güncelle
npm install expo@latest

# Bağımlılıkları düzelt
npx expo install --fix

# Tekrar dene
npm start
```

## 🔧 Şu Anda Yapılabilecekler

Backend API çalışıyor, şunları test edebilirsiniz:

### 1. Postman ile API Test

**Health Check:**
```
GET http://localhost:3001/api/health
```

**Kayıt:**
```
POST http://localhost:3001/api/auth/register
Content-Type: application/json

{
  "email": "test@test.com",
  "password": "123456",
  "username": "testuser",
  "kvkkAccepted": true
}
```

**Giriş:**
```
POST http://localhost:3001/api/auth/login
Content-Type: application/json

{
  "email": "test@test.com",
  "password": "123456"
}
```

### 2. Tarayıcıda Test

```
http://localhost:3001/api/health
```

### 3. MySQL Kontrol

```bash
mysql -u root -proot123 -e "USE pomodoro_app; SHOW TABLES;"
```

## 📊 Durum Özeti

| Bileşen | Durum | Açıklama |
|---------|-------|----------|
| MySQL | ✅ Çalışıyor | Port 3306 |
| Backend API | ✅ Çalışıyor | Port 3001 |
| Frontend | ⚠️ Expo Sorunu | Node.js 24 |
| Kod | ✅ Hatasız | Syntax temiz |

## 🎯 Önerilen Aksiyon

**En Hızlı Çözüm:**
1. Node.js 20 LTS kur
2. Terminal'i yeniden başlat
3. `npm start` çalıştır

**Tahmini Süre:** 10 dakika

## 📝 Notlar

- Backend API çalışıyor, frontend sorunu var
- Kod hatasız, sadece runtime sorunu
- Node.js 20'ye geçince düzelecek
- Veriler MySQL'de güvenle saklanıyor

## 🆘 Hala Sorun Varsa

1. `.expo` klasörünü sil
2. `node_modules` klasörünü sil
3. `npm install` çalıştır
4. `npm start` çalıştır

```bash
rm -rf .expo node_modules
npm install
npm start
```

## ✅ Başarı Kriterleri

Şunları görmelisiniz:
```
Starting Metro Bundler
› Metro waiting on exp://192.168.1.100:8081
› Scan the QR code above with Expo Go (Android) or the Camera app (iOS)
```

Veya web için:
```
Webpack compiled successfully
```

## 🎉 Sonuç

Sorun Node.js versiyonundan kaynaklanıyor. Node.js 20 LTS'ye geçince düzelecek!

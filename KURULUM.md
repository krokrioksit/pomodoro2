# Pomodoro Uygulaması Kurulum Rehberi

## Gereksinimler

- Node.js (v16 veya üzeri)
- npm veya yarn
- Expo CLI
- Android Studio veya Xcode (fiziksel cihaz için gerekli değil)

## Adım 1: Bağımlılıkları Yükle

```bash
npm install
```

## Adım 2: Backend Sunucusunu Başlat

```bash
cd server
npm install
npm start
```

Sunucu http://localhost:3001 adresinde çalışacak.

### Mobil Cihazdan Bağlanmak İçin

1. Bilgisayarınızın IP adresini bulun:
   - Windows: `ipconfig` komutunu çalıştırın
   - Mac/Linux: `ifconfig` komutunu çalıştırın

2. `src/config/config.js` dosyasını açın ve SERVER_URL'i güncelleyin:
   ```javascript
   export const SERVER_URL = 'http://192.168.1.100:3001'; // Kendi IP'nizi yazın
   ```

3. Bilgisayar ve telefon aynı WiFi ağında olmalı!

## Adım 3: Mobil Uygulamayı Başlat

Yeni bir terminal açın:

```bash
npm start
```

Expo Go uygulamasını telefonunuza indirin ve QR kodu tarayın.

## Özellikler

✅ 4 bilimsel Pomodoro şablonu
✅ Otomatik telefon kilitleme (15 saniye kuralı)
✅ Online grup çalışması
✅ İstatistik takibi
✅ Bildirimler
✅ Seri (streak) sistemi

## Sorun Giderme

### Backend bağlantı hatası
- `src/services/groupService.js` dosyasında sunucu URL'ini kontrol edin
- Bilgisayarınızın IP adresini kullanın (localhost yerine)

### Bildirimler çalışmıyor
- Uygulama izinlerini kontrol edin
- Expo Go yerine standalone build kullanın

### Telefon kilitleme çalışmıyor
- Bu özellik sadece standalone build'de tam çalışır
- Development modunda sınırlı çalışabilir

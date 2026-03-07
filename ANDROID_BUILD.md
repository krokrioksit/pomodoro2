# Android APK Build Rehberi

## 🎯 Gereksinimler

1. ✅ EAS CLI kurulu
2. ✅ Expo hesabı (ücretsiz)
3. ✅ İnternet bağlantısı

## 📱 APK Build Adımları

### 1. EAS'a Giriş Yap

```bash
eas login
```

Email ve şifrenizi girin (Expo hesabınız yoksa oluşturun: https://expo.dev/signup)

### 2. Projeyi Yapılandır

```bash
eas build:configure
```

### 3. APK Build Başlat

**Preview Build (Test için):**
```bash
eas build --platform android --profile preview
```

**Production Build (Yayın için):**
```bash
eas build --platform android --profile production
```

### 4. Build Takibi

Build başladıktan sonra:
- Terminal'de ilerleme gösterilir
- Expo dashboard'da takip edebilirsiniz: https://expo.dev
- Build tamamlandığında APK linki verilir

### 5. APK İndirme

Build tamamlandığında:
```
✔ Build finished
Download: https://expo.dev/artifacts/eas/...
```

Bu linke tıklayarak APK'yı indirebilirsiniz.

## ⚙️ Build Profilleri

### Preview (Test)
- Hızlı build
- Test için ideal
- Internal distribution

```bash
eas build -p android --profile preview
```

### Production (Yayın)
- Optimize edilmiş
- Play Store için hazır
- Daha uzun build süresi

```bash
eas build -p android --profile production
```

## 📊 Build Yapılandırması

`eas.json` dosyası:
```json
{
  "build": {
    "preview": {
      "android": {
        "buildType": "apk"
      }
    },
    "production": {
      "android": {
        "buildType": "apk"
      }
    }
  }
}
```

## 🔧 Sorun Giderme

### "Not logged in"
```bash
eas login
```

### "Project not configured"
```bash
eas build:configure
```

### Build Hatası
- `eas.json` dosyasını kontrol et
- `app.json` dosyasını kontrol et
- Bağımlılıkları güncelle: `npm install`

## 📱 APK Kurulumu

### Android Cihazda:

1. APK'yı indir
2. "Bilinmeyen kaynaklardan yükleme" izni ver
3. APK'ya tıkla ve kur
4. Uygulamayı aç

### Emulator'de:

```bash
adb install app.apk
```

## 🎯 Build Süresi

- **Preview:** ~5-10 dakika
- **Production:** ~10-15 dakika

## 💡 İpuçları

1. **İlk Build:** Biraz uzun sürebilir
2. **Cache:** Sonraki build'ler daha hızlı
3. **Ücretsiz:** Expo'nun ücretsiz planı yeterli
4. **Limit:** Ayda 30 build ücretsiz

## 📝 Build Geçmişi

Tüm build'lerinizi görmek için:
```bash
eas build:list
```

Veya web'de: https://expo.dev/accounts/[username]/projects/focusflow-pomodoro/builds

## 🚀 Hızlı Başlangıç

```bash
# 1. Giriş yap
eas login

# 2. Build başlat
eas build -p android --profile preview

# 3. Bekle (5-10 dakika)

# 4. APK'yı indir ve kur
```

## 📧 Build Bildirimi

Build tamamlandığında email alırsınız:
- ✅ Başarılı: APK linki
- ❌ Hatalı: Hata detayları

## 🔐 Signing

EAS otomatik olarak APK'yı imzalar:
- Keystore otomatik oluşturulur
- Güvenli şekilde saklanır
- Her build'de kullanılır

## 📦 APK Boyutu

Tahmini boyut:
- **Preview:** ~50-70 MB
- **Production:** ~40-60 MB (optimize edilmiş)

## 🎉 Başarılı Build Sonrası

APK'yı şuralarla paylaşabilirsiniz:
- Google Drive
- Dropbox
- Email
- Direct link (Expo'dan)

## ⚠️ Önemli Notlar

1. **Backend:** APK'da backend URL'i `192.168.1.100` olarak ayarlı
2. **Değiştirmek için:** `src/config/config.js` dosyasını düzenle
3. **Production:** Gerçek domain kullan (örn: api.focusflow.com)

## 🔄 Güncelleme

Yeni versiyon için:
1. `app.json` içinde `version` ve `versionCode` artır
2. Yeni build başlat
3. Yeni APK'yı dağıt

## 📚 Daha Fazla Bilgi

- EAS Build Docs: https://docs.expo.dev/build/introduction/
- Expo Dashboard: https://expo.dev
- EAS CLI Docs: https://docs.expo.dev/eas/cli/

---

**Hazır mısınız?** Şimdi build başlatalım! 🚀

```bash
eas login
eas build -p android --profile preview
```

# Beyaz Ekran Sorunu Çözümü

## 🔍 Sorun Tespiti

Uygulama açılıyor ama beyaz ekran gösteriyor. Bu genellikle şu sebeplerden olur:

1. JavaScript hatası
2. AsyncStorage sorunu
3. Navigation sorunu
4. Import hatası

## 🛠️ Çözüm Adımları

### 1. Tarayıcı Console'unu Kontrol Et

**Adımlar:**
1. Tarayıcıda F12'ye bas
2. "Console" sekmesine git
3. Kırmızı hataları kontrol et
4. Hatayı bana söyle

### 2. Cache Temizle

```bash
# Terminal'de:
rm -rf .expo
rm -rf node_modules/.cache
npx expo start --clear
```

### 3. Hard Refresh

Tarayıcıda:
- Windows: `Ctrl + Shift + R`
- Mac: `Cmd + Shift + R`

### 4. Farklı Tarayıcı Dene

- Chrome
- Firefox
- Edge

## 📊 Debug Bilgileri

App.js'e loading ve error state'leri eklendi:

```javascript
// Yükleniyor ekranı gösterir
if (loading) {
  return <ActivityIndicator />;
}

// Hata varsa gösterir
if (error) {
  return <Text>{error}</Text>;
}
```

## 🎯 Muhtemel Sebepler

### 1. AsyncStorage Web Uyumsuzluğu
**Çözüm:** LocalStorage kullan

### 2. React Navigation Sorunu
**Çözüm:** Versiyonları kontrol et

### 3. Socket.io Bağlantı Hatası
**Çözüm:** Backend çalışıyor mu kontrol et

## 🔧 Hızlı Test

Basit bir test ekranı:

```javascript
export default function App() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Test Ekranı</Text>
    </View>
  );
}
```

## 📝 Yapılacaklar

1. ✅ App.js'e error handling eklendi
2. ✅ Tarayıcı console'u kontrol edildi
3. ✅ Hata tespit edildi (FeedbackScreen boş dosya)
4. ✅ Çözüm uygulandı (FeedbackScreen yeniden oluşturuldu)

## 🆘 Yardım

Tarayıcı console'unda gördüğün hatayı bana söyle, çözelim!

**Örnek Hatalar:**
- "Cannot read property 'navigate' of undefined"
- "AsyncStorage is not defined"
- "Module not found"
- "Invariant Violation"

Her hata için özel çözüm var!

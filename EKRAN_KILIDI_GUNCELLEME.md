# Ekran Kilidi vs Başka Uygulama Ayrımı

## Sorun
Kullanıcı cihazını kapattığında (ekran kilidi) Pomodoro iptal oluyordu. Bu istenmeyen bir davranıştı çünkü kullanıcı sadece telefonu cebine koymuş olabilir.

## Çözüm
AppState geçişlerini daha dikkatli analiz ederek ekran kilidi ile başka uygulamaya geçişi ayırt ediyoruz.

## AppState Geçişleri

### Senaryo 1: Ekran Kilidi (Cihaz Kapatma) ✅ İZİN VERİLİR
```
active → background
```
- Kullanıcı güç tuşuna basıyor
- Ekran kapanıyor
- Pomodoro DEVAM EDİYOR ✅

### Senaryo 2: Başka Uygulamaya Geçiş ⚠️ SAYAÇ BAŞLAR
```
active → inactive → background
```
- Kullanıcı home tuşuna basıyor veya başka uygulamaya geçiyor
- Önce `inactive` durumuna geçiyor
- Sonra `background` durumuna geçiyor
- 15 saniye sayacı BAŞLIYOR ⚠️

### Senaryo 3: Bildirim Çekmece ℹ️ SAYAÇ BAŞLAMAZ
```
active → inactive → active
```
- Kullanıcı bildirimleri çekiyor
- Kısa süre `inactive` oluyor
- Hemen `active`'e dönüyor
- Sayaç başlamıyor ✅

## Kod Mantığı

```javascript
handleAppStateChange = (nextAppState) => {
  if (nextAppState === 'active') {
    // Uygulama aktif - her şeyi sıfırla
    this.unlockTime = 0;
    this.wasInactive = false;
  } 
  else if (nextAppState === 'inactive') {
    // Geçiş durumu - sadece flag işaretle
    this.wasInactive = true;
  } 
  else if (nextAppState === 'background') {
    if (this.wasInactive) {
      // inactive -> background = Başka uygulama
      this.unlockTime = Date.now(); // SAYAÇ BAŞLA
    } else {
      // Direkt background = Ekran kilidi
      this.unlockTime = 0; // SAYAÇ BAŞLATMA
    }
  }
}
```

## Yeni Özellikler

### 1. wasInactive Flag
- `inactive` durumuna geçildiğinde `true` olur
- `background`'a geçerken kontrol edilir
- `active`'e dönünce sıfırlanır

### 2. Akıllı Sayaç
- Sadece başka uygulamaya geçişte başlar
- Ekran kilidinde başlamaz
- Uygulama içi geçişlerde başlamaz

### 3. Güncellenmiş Uyarı Mesajları
```
⚠️ Başka uygulamaya geçerseniz 15 saniye içinde dönmelisiniz
💡 Ekran kilidi (cihaz kapatma) Pomodoro'yu iptal etmez
```

## Test Senaryoları

### ✅ Test 1: Ekran Kilidi
1. Pomodoro başlat
2. Güç tuşuna bas (ekranı kapat)
3. 20 saniye bekle
4. Ekranı aç
5. **Sonuç:** Pomodoro devam ediyor ✅

### ⚠️ Test 2: Başka Uygulamaya Geçiş
1. Pomodoro başlat
2. Home tuşuna bas veya başka uygulamaya geç
3. 10 saniye bekle
4. **Sonuç:** Uyarı alırsın: "5 saniye kaldı" ⚠️
5. 15 saniye bekle
6. **Sonuç:** Pomodoro iptal olur ❌

### ✅ Test 3: Bildirim Çekmece
1. Pomodoro başlat
2. Yukarıdan bildirimleri çek
3. Bildirimlere bak
4. Geri dön
5. **Sonuç:** Pomodoro devam ediyor ✅

### ✅ Test 4: Uygulama İçi Gezinme
1. Pomodoro başlat
2. Farklı sekmelere git (Hesabım, Gruplar, vb.)
3. İstediğin kadar kal
4. **Sonuç:** Pomodoro devam ediyor ✅

## Console Logları

Geliştirme sırasında şu logları göreceksiniz:

```
AppState değişti: active -> inactive
Uygulama inactive (ekran kilidi veya geçiş)

AppState değişti: inactive -> background
Başka uygulamaya geçildi - sayaç başladı

// veya

AppState değişti: active -> background
Ekran kilidi (cihaz kapatıldı) - sayaç başlamadı
```

## Notlar

- Web ortamında AppState davranışı farklı olabilir
- Native mobil uygulamada tam olarak çalışır
- Tarayıcıda sekme değiştirme "background" olarak algılanır
- Bu yüzden web'de test ederken dikkatli olun

## Özet

| Durum | AppState Geçişi | Sayaç | Sonuç |
|-------|----------------|-------|-------|
| Ekran Kilidi | active → background | ❌ Başlamaz | ✅ Devam |
| Başka Uygulama | active → inactive → background | ✅ Başlar | ⚠️ 15 sn |
| Bildirim | active → inactive → active | ❌ Başlamaz | ✅ Devam |
| Uygulama İçi | active (kalır) | ❌ Başlamaz | ✅ Devam |

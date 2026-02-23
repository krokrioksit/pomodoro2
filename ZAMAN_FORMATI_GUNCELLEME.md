# Zaman Formatı ve Kısmi Pomodoro Güncellemesi

## Yapılan Değişiklikler

### 1. Kısmi Pomodoro Kaydı Düzeltildi ✅

**Sorun:** Pomodoro tamamlanmadan durdurulduğunda geçen süre kaydedilmiyordu.

**Çözüm:**
- `TimerScreen.js` - `handleStop` fonksiyonu `async` yapıldı
- Sadece çalışma süresi (work) kaydediliyor, mola (break) kaydedilmiyor
- En az 1 dakika çalışma varsa kayıt yapılıyor
- Kullanıcıya kaç dakika kaydedildiği bildiriliyor

```javascript
const handleStop = async () => {
  // ...
  if (elapsedTime > 0 && !isBreak) {
    const elapsedMinutes = Math.floor(elapsedTime / 60);
    if (elapsedMinutes > 0) {
      await storageService.savePartialPomodoro({
        template: template.name,
        duration: elapsedMinutes,
        completed: false
      });
      alert(`${elapsedMinutes} dakika çalışma süreniz kaydedildi`);
    }
  }
};
```

### 2. Zaman Formatı Seçeneği Eklendi ⏱️

**Özellik:** Kullanıcılar ayarlardan istatistiklerin nasıl gösterileceğini seçebilir.

**Formatlar:**
- ⏱️ **Saniye** - Örnek: 3600 saniye
- ⏰ **Dakika** - Örnek: 60 dakika (varsayılan)
- 🕐 **Saat** - Örnek: 1.5 saat

**Güncellenen Dosyalar:**

#### SettingsScreen.js
- Zaman formatı seçim butonları eklendi
- Seçilen format AsyncStorage'a kaydediliyor
- Aktif format vurgulanıyor (kırmızı arka plan + beyaz kenarlık)

#### storageService.js
Yeni fonksiyonlar eklendi:
```javascript
async getTimeFormat() // Kayıtlı formatı getirir
convertTime(minutes, format) // Dakikayı seçilen formata çevirir
getTimeLabel(format) // Format etiketini döndürür
```

#### StatisticsCard.js (Component)
- Zaman formatını otomatik yükler
- İstatistikleri seçilen formatta gösterir
- Format değiştiğinde otomatik güncellenir

#### ProfileScreen.js
- Zaman formatını yükler
- `displayTime` ve `timeLabel` state'leri eklendi
- İstatistikler seçilen formatta gösteriliyor

### 3. Dönüşüm Mantığı

```javascript
convertTime(minutes, format) {
  switch (format) {
    case 'seconds':
      return Math.round(minutes * 60);
    case 'hours':
      return Math.round((minutes / 60) * 10) / 10; // 1 ondalık
    case 'minutes':
    default:
      return minutes;
  }
}
```

**Örnekler:**
- 90 dakika → 5400 saniye
- 90 dakika → 90 dakika
- 90 dakika → 1.5 saat

## Kullanım

### Kısmi Pomodoro Kaydetme
1. Pomodoro başlat
2. İstediğin zaman "Durdur" butonuna bas
3. Geçen süre otomatik kaydedilir
4. Bildirim alırsın: "X dakika çalışma süreniz kaydedildi"

### Zaman Formatını Değiştirme
1. Ana ekrandan "⚙️ Ayarlar" butonuna tıkla
2. "⏱️ Zaman Gösterim Formatı" bölümüne git
3. İstediğin formatı seç (Saniye/Dakika/Saat)
4. Onay mesajı alırsın
5. Tüm istatistikler yeni formatta gösterilir

## Test Senaryoları

### Kısmi Pomodoro Testi
- ✅ 25 dakikalık pomodoro başlat
- ✅ 10 dakika sonra durdur
- ✅ İstatistiklerde 10 dakika eklenmeli
- ✅ Profilde toplam süre artmalı

### Zaman Formatı Testi
- ✅ Ayarlardan "Saniye" seç
- ✅ Ana ekran ve profilde saniye cinsinden gösterilmeli
- ✅ "Saat" seç
- ✅ Ondalıklı saat gösterilmeli (örn: 1.5 saat)

## Notlar

- Kısmi pomodorolar `partial: true` flag'i ile işaretlenir
- Sadece çalışma süreleri kaydedilir, molalar kaydedilmez
- Zaman formatı değişikliği tüm ekranlarda otomatik yansır
- Saat formatında 1 ondalık basamak gösterilir (1.5, 2.3 gibi)
- Varsayılan format "dakika"dır

## Etkilenen Ekranlar

1. ⏱️ **TimerScreen** - Kısmi pomodoro kaydı
2. ⚙️ **SettingsScreen** - Format seçimi
3. 🏠 **HomeScreen** - İstatistik gösterimi
4. 👤 **ProfileScreen** - Detaylı istatistikler
5. 📊 **StatisticsCard** - Component güncellendi

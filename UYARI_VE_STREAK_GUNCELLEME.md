# Uyarı Bildirimi ve Streak Güncellemesi

## Yapılan Değişiklikler

### 1. Pomodoro İptal Uyarısı ✅

**Özellik:** Uygulama arka planda 10 saniye kaldığında kullanıcıya uyarı verilir.

**Mantık:**
- Uygulama arka plana gidince sayaç başlar
- 10. saniyede uyarı gösterilir: "⚠️ Uyarı: Uygulamaya dönmezseniz 5 saniye içinde Pomodoro iptal edilecek!"
- 15. saniyede Pomodoro iptal edilir
- Uygulama tekrar açılınca sayaç sıfırlanır

**Güncellenen Dosya:** `src/services/screenLockService.js`

```javascript
// 10 saniye geçtiğinde uyarı ver (5 saniye kaldı)
if (elapsedSeconds === 10 && !this.warningShown) {
  alert('⚠️ Uyarı: Uygulamaya dönmezseniz 5 saniye içinde Pomodoro iptal edilecek!');
  this.warningShown = true;
}
```

**Yeni Özellikler:**
- `warningShown` flag'i - Uyarının sadece bir kez gösterilmesini sağlar
- Uygulama aktif olunca flag sıfırlanır
- Her arka plan oturumu için yeni uyarı

### 2. Uygulama İçi/Dışı Ayrımı ✅

**Önceki Durum:** Telefon açıkken (uygulama içinde bile) 15 saniye kuralı uygulanıyordu

**Yeni Durum:** 
- ✅ Uygulama içinde gezinme → Sayaç çalışmıyor
- ✅ Farklı sekmelere gitme → Sayaç çalışmıyor  
- ✅ Uygulama arka plana gitme → Sayaç başlıyor
- ✅ Başka uygulamaya geçme → Sayaç başlıyor

**Mantık:**
```javascript
if (nextAppState === 'active') {
  // Uygulama içinde - sayaç sıfır
  this.unlockTime = 0;
} else if (nextAppState === 'background' || nextAppState === 'inactive') {
  // Uygulama dışında - sayaç başla
  this.unlockTime = Date.now();
}
```

### 3. Streak Debug Logları Eklendi 🔍

**Sorun:** Günlük streak çalışmıyor gibi görünüyor

**Çözüm:** Detaylı console.log'lar eklendi

**Loglar:**
```
=== STREAK GÜNCELLEME BAŞLADI ===
User ID: 1234567890
Mevcut streak verisi: {...}
Bugünün tarihi: 2026-02-22
Dünün tarihi: 2026-02-21
Son tamamlanan tarih: 2026-02-21
Streak devam ediyor, +1 ekleniyor
Güncellenmiş streak verisi: {...}
Streak güncellendi: 5 gün
=== STREAK GÜNCELLEME BİTTİ ===
```

**Test Adımları:**
1. Pomodoro tamamla
2. F12 ile konsolu aç
3. Streak loglarını kontrol et
4. Hangi durumda olduğunu gör:
   - "Bugün zaten tamamlandı" → Aynı gün 2. pomodoro
   - "Streak devam ediyor" → Dün de tamamlanmış
   - "Streak kırıldı" → Dün tamamlanmamış

## Test Senaryoları

### Uyarı Testi
1. Pomodoro başlat
2. Uygulamayı minimize et veya başka uygulamaya geç
3. 10 saniye bekle
4. Uyarı mesajı görmelisin: "5 saniye içinde iptal edilecek"
5. Uygulamaya dön → Sayaç sıfırlanır
6. Tekrar minimize et → Yeni uyarı alırsın

### Uygulama İçi Test
1. Pomodoro başlat
2. Uygulama içinde farklı sekmelere git (Hesabım, Gruplar, vb.)
3. İstediğin kadar kal
4. Pomodoro iptal olmamalı

### Streak Test
1. İlk gün: Pomodoro tamamla → Streak: 1
2. İkinci gün: Pomodoro tamamla → Streak: 2
3. Üçüncü gün: Pomodoro tamamlama → Streak kırılır
4. Dördüncü gün: Pomodoro tamamla → Streak: 1 (yeniden başlar)

## Sorun Giderme

### Streak Çalışmıyorsa:
1. F12 ile konsolu aç
2. Pomodoro tamamla
3. "=== STREAK GÜNCELLEME BAŞLADI ===" logunu ara
4. Hangi durumda olduğunu kontrol et
5. `lastCompletedDate` değerini kontrol et
6. Tarih formatını kontrol et (YYYY-MM-DD)

### Uyarı Gelmiyorsa:
1. Konsolu kontrol et: "Uyarı: 5 saniye kaldı!"
2. `warningShown` flag'ini kontrol et
3. AppState değişikliklerini kontrol et
4. `unlockTime` değerini kontrol et

## Notlar

- Uyarı sadece web'de `alert()` ile gösterilir
- Native uygulamada bildirim sistemi kullanılmalı
- Streak her gün sadece bir kez artırılır
- Aynı gün birden fazla pomodoro tamamlanabilir ama streak sadece 1 artar
- Streak kırılırsa 1'den başlar

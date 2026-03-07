# Pomodoro Uygulaması Test Listesi

## ✅ Tamamlanan Özellikler

### 1. Temel Pomodoro Özellikleri
- [x] 4 bilimsel Pomodoro şablonu (Classic, Extended, Ultradian, Short Burst)
- [x] Zamanlayıcı (başlat, duraklat, durdur)
- [x] Çalışma ve mola döngüleri
- [x] Geçen süre göstergesi (dakika/saniye)
- [x] Kısmi pomodoro kaydı (tamamlanmasa bile)

### 2. Ekran Kilidi ve Güvenlik
- [x] Uygulama arka planda 15 saniye kuralı
- [x] Ekran kilidi (cihaz kapatma) pomodoro'yu iptal etmez
- [x] Başka uygulamaya geçişte 15 saniye sayacı
- [x] 10. saniyede uyarı bildirimi (5 saniye kaldı)
- [x] Uygulama içi gezinme serbest

### 3. Kullanıcı Sistemi
- [x] Kayıt olma (email, şifre, kullanıcı adı)
- [x] Giriş yapma
- [x] Email validasyonu (RFC 5322)
- [x] Şifre güvenlik kontrolü (min 6 karakter)
- [x] Kullanıcı adı validasyonu (3-20 karakter)
- [x] KVKK onay metni
- [x] Bio/açıklama ekleme
- [x] Profil görüntüleme

### 4. Grup Sistemi
- [x] Grup oluşturma
- [x] Gruplara katılma (max 5 grup)
- [x] Gruptan ayrılma
- [x] Grup üyelerini görüntüleme
- [x] Grup oturumları
- [x] Grup ranking sistemi

### 5. Arkadaşlık Sistemi
- [x] Arkadaş ekleme
- [x] Arkadaşlık istekleri (kabul/red)
- [x] Arkadaş listesi
- [x] Arkadaş profili görüntüleme
- [x] Gruba davet etme (max 3 davet/gün)
- [x] Grup davetlerini kabul/red

### 6. Ranking ve Rozetler
- [x] Haftalık puan sistemi
- [x] Toplam puan
- [x] İlk 3'e özel rozetler:
  - 🏆 Aziz Sancar (1.)
  - 🥈 Oktay Sinanoğlu (2.)
  - 🥉 Daron Acemoğlu (3.)
- [x] Rozet geçmişi

### 7. Streak (Seri) Sistemi
- [x] Günlük streak sayacı (🔥)
- [x] En uzun streak
- [x] Toplam gün sayısı
- [x] "Bugün tamamlandı" rozeti
- [x] Streak risk uyarısı
- [x] Günlük bildirimler (8:00, 12:00, 20:00)

### 8. İstatistikler
- [x] Tamamlanan pomodoro sayısı
- [x] Toplam çalışma süresi
- [x] Zaman formatı seçimi (saniye/dakika/saat)
- [x] Kısmi pomodoro kayıtları
- [x] Pomodoro geçmişi

### 9. Bildirimler
- [x] Çalışma süresi bittiğinde
- [x] Mola süresi bittiğinde
- [x] Günlük hatırlatmalar (3 adet)
- [x] Streak risk uyarısı
- [x] Grup davet bildirimleri

### 10. Admin Paneli
- [x] IP tabanlı erişim kontrolü
- [x] Şifre koruması
- [x] Kullanıcı listesi
- [x] Grup listesi
- [x] Pomodoro geçmişi
- [x] Seçmeli veri silme
- [x] Tüm veri silme
- [x] Veri dışa aktarma (JSON)

### 11. Ayarlar
- [x] Ses efektleri
- [x] Titreşim
- [x] Otomatik kilitleme
- [x] Zaman formatı (saniye/dakika/saat)

## 🧪 Test Senaryoları

### Pomodoro Testi
1. [ ] Pomodoro başlat
2. [ ] Geçen süre sayacını kontrol et
3. [ ] 1-2 dakika bekle
4. [ ] Durdur butonuna bas
5. [ ] "X dakika kaydedildi" mesajını gör
6. [ ] İstatistiklerde sürenin arttığını kontrol et

### Ekran Kilidi Testi
1. [ ] Pomodoro başlat
2. [ ] Cihazı kapat (güç tuşu)
3. [ ] 20 saniye bekle
4. [ ] Cihazı aç
5. [ ] Pomodoro devam ediyor olmalı ✅

### Başka Uygulama Testi
1. [ ] Pomodoro başlat
2. [ ] Başka uygulamaya geç
3. [ ] 10 saniye bekle
4. [ ] "5 saniye kaldı" uyarısını gör
5. [ ] Uygulamaya dön veya 15 saniye bekle
6. [ ] 15 saniye sonra pomodoro iptal olmalı ❌

### Streak Testi
1. [ ] İlk gün: Pomodoro tamamla
2. [ ] Streak: 1 olmalı
3. [ ] İkinci gün: Pomodoro tamamla
4. [ ] Streak: 2 olmalı
5. [ ] Üçüncü gün: Pomodoro tamamlama
6. [ ] Dördüncü gün: Pomodoro tamamla
7. [ ] Streak: 1 olmalı (yeniden başladı)

### Zaman Formatı Testi
1. [ ] Ayarlar → Zaman Formatı
2. [ ] "Saniye" seç
3. [ ] Ana ekran ve profilde saniye gösterilmeli
4. [ ] "Saat" seç
5. [ ] Ondalıklı saat gösterilmeli (1.5 saat)

### Admin Panel Testi
1. [ ] Farklı IP'den admin butonu görünmemeli
2. [ ] Kendi IP'nden admin butonu görünmeli
3. [ ] Admin paneline gir
4. [ ] Seçim modunu aktifleştir
5. [ ] Birkaç öğe seç
6. [ ] Seçilenleri sil
7. [ ] Sadece seçilenler silinmeli

### Grup Davet Testi
1. [ ] Arkadaş ekle
2. [ ] Bir gruba katıl
3. [ ] Arkadaşın profiline git
4. [ ] "Gruba Davet Et" butonuna tıkla
5. [ ] Grup seç
6. [ ] Arkadaş davet almalı
7. [ ] Arkadaş kabul edince gruba katılmalı

## 🐛 Bilinen Sorunlar

- [ ] Web'de AppState davranışı farklı olabilir
- [ ] Tarayıcıda sekme değiştirme "background" olarak algılanır
- [ ] IP kontrolü internet bağlantısı gerektirir

## 📝 Notlar

- Tüm veriler AsyncStorage'da saklanır
- Web ortamında `alert()` ve `confirm()` kullanılır
- Native uygulamada bildirim sistemi farklı çalışır
- Admin IP: 192.168.1.100
- Admin Şifre: admin123

## 🚀 Sonraki Adımlar

- [ ] Native mobil uygulama testi
- [ ] Gerçek bildirim sistemi (native)
- [ ] Backend API entegrasyonu
- [ ] Veritabanı entegrasyonu
- [ ] Push notification
- [ ] Sosyal medya paylaşımı
- [ ] Tema seçenekleri (dark/light)
- [ ] Dil seçenekleri (TR/EN)

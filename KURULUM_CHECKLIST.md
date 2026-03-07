# MySQL Kurulum Kontrol Listesi ✅

Bu listeyi takip ederek sisteminizi adım adım kurun.

## 📋 Ön Hazırlık

- [ ] Node.js kurulu (v14+)
- [ ] npm veya yarn kurulu
- [ ] Proje dosyaları indirildi
- [ ] Terminal/Command Prompt açık

## 🗄️ MySQL Kurulumu

### Seçenek A: XAMPP (Önerilen)
- [ ] XAMPP indirildi (https://www.apachefriends.org/)
- [ ] XAMPP kuruldu
- [ ] XAMPP Control Panel açıldı
- [ ] MySQL "Start" butonuna tıklandı
- [ ] MySQL "Running" durumunda

### Seçenek B: MySQL Community Server
- [ ] MySQL Community Server indirildi
- [ ] MySQL kuruldu
- [ ] Root şifresi belirlendi
- [ ] MySQL servisi çalışıyor

## 🔧 Veritabanı Oluşturma

### phpMyAdmin ile (XAMPP)
- [ ] Tarayıcıda http://localhost/phpmyadmin açıldı
- [ ] "SQL" sekmesine tıklandı
- [ ] `server/database.sql` dosyası açıldı
- [ ] Tüm SQL kodu kopyalandı
- [ ] phpMyAdmin'e yapıştırıldı
- [ ] "Go" butonuna tıklandı
- [ ] "pomodoro_app" veritabanı oluşturuldu
- [ ] 11 tablo görünüyor

### MySQL Workbench ile
- [ ] MySQL Workbench açıldı
- [ ] Bağlantı seçildi
- [ ] File > Open SQL Script
- [ ] `server/database.sql` seçildi
- [ ] Execute (⚡) butonuna tıklandı
- [ ] Tüm komutlar başarıyla çalıştı

### Komut Satırı ile
- [ ] Terminal açıldı
- [ ] `mysql -u root -p < server/database.sql` komutu çalıştırıldı
- [ ] Şifre girildi
- [ ] Hata mesajı alınmadı

## ⚙️ Sunucu Yapılandırması

- [ ] `server/.env` dosyası açıldı
- [ ] `DB_HOST` kontrol edildi (localhost)
- [ ] `DB_USER` kontrol edildi (root)
- [ ] `DB_PASSWORD` ayarlandı
  - [ ] XAMPP için boş bırakıldı
  - [ ] MySQL Community için şifre yazıldı
- [ ] `DB_NAME` kontrol edildi (pomodoro_app)
- [ ] `JWT_SECRET` kontrol edildi
- [ ] Dosya kaydedildi

## 📦 Bağımlılıklar

### Server Bağımlılıkları
- [ ] Terminal'de `cd server` komutu çalıştırıldı
- [ ] `npm install` komutu çalıştırıldı
- [ ] Tüm paketler yüklendi
- [ ] Hata mesajı alınmadı

### Ana Proje Bağımlılıkları
- [ ] Terminal'de `cd ..` komutu çalıştırıldı
- [ ] `npm install` komutu çalıştırıldı (eğer gerekiyorsa)
- [ ] Tüm paketler yüklendi

## 🚀 Sunucu Başlatma

- [ ] Terminal'de `cd server` komutu çalıştırıldı
- [ ] `node index.js` komutu çalıştırıldı
- [ ] "✅ MySQL veritabanına bağlandı" mesajı görüldü
- [ ] "Sunucu 3001 portunda çalışıyor" mesajı görüldü
- [ ] Hata mesajı yok

## 🧪 Sunucu Testi

- [ ] Yeni terminal penceresi açıldı
- [ ] Tarayıcıda http://localhost:3001/api/health açıldı
- [ ] `{"status":"OK","message":"Sunucu çalışıyor"}` yanıtı alındı

VEYA

- [ ] `curl http://localhost:3001/api/health` komutu çalıştırıldı
- [ ] Başarılı yanıt alındı

## 📱 Uygulama Başlatma

- [ ] Yeni terminal penceresi açıldı
- [ ] Proje ana dizinine gidildi
- [ ] `npm start` komutu çalıştırıldı
- [ ] Expo DevTools açıldı
- [ ] QR kod görünüyor (mobil için)
- [ ] VEYA web tarayıcısı açıldı

## ✅ İlk Test

### Kayıt Testi
- [ ] Uygulama açıldı
- [ ] "Kayıt Ol" butonuna tıklandı
- [ ] Email girildi
- [ ] Kullanıcı adı girildi
- [ ] Şifre girildi
- [ ] KVKK onaylandı
- [ ] "Kayıt Ol" butonuna tıklandı
- [ ] Başarıyla kayıt olundu
- [ ] Ana ekrana yönlendirildi

### Giriş Testi
- [ ] Çıkış yapıldı
- [ ] "Giriş Yap" ekranına gidildi
- [ ] Email girildi
- [ ] Şifre girildi
- [ ] "Giriş Yap" butonuna tıklandı
- [ ] Başarıyla giriş yapıldı
- [ ] Ana ekrana yönlendirildi

### Pomodoro Testi
- [ ] Bir Pomodoro şablonu seçildi
- [ ] "Başlat" butonuna tıklandı
- [ ] Timer çalışıyor
- [ ] Timer tamamlandı
- [ ] İstatistikler güncellendi
- [ ] Streak güncellendi

### Veritabanı Kontrolü
- [ ] phpMyAdmin açıldı
- [ ] "pomodoro_app" veritabanı seçildi
- [ ] "users" tablosuna tıklandı
- [ ] Yeni kullanıcı görünüyor
- [ ] "pomodoro_history" tablosuna tıklandı
- [ ] Pomodoro kaydı görünüyor

## 🎯 Opsiyonel Testler

### Grup Testi
- [ ] "Gruplar" sekmesine gidildi
- [ ] "Grup Oluştur" butonuna tıklandı
- [ ] Grup adı girildi
- [ ] Grup oluşturuldu
- [ ] Grup listede görünüyor

### Arkadaş Testi
- [ ] İkinci bir hesap oluşturuldu
- [ ] "Kullanıcı Ara" ekranına gidildi
- [ ] İlk kullanıcı arandı
- [ ] Arkadaşlık isteği gönderildi
- [ ] İlk hesaba giriş yapıldı
- [ ] Arkadaşlık isteği görünüyor
- [ ] İstek kabul edildi

### Admin Panel Testi (IP: 192.168.1.100)
- [ ] IP adresi 192.168.1.100
- [ ] Ana ekranda "Admin Panel" butonu görünüyor
- [ ] Admin Panel'e tıklandı
- [ ] Şifre girildi (admin123)
- [ ] Tüm kullanıcılar görünüyor
- [ ] Tüm gruplar görünüyor
- [ ] Tüm pomodoro geçmişi görünüyor

## 🐛 Sorun Giderme

Eğer bir adımda sorun yaşarsanız:

- [ ] Hata mesajını okudum
- [ ] Console loglarını kontrol ettim
- [ ] MySQL servisinin çalıştığını kontrol ettim
- [ ] `.env` dosyasını kontrol ettim
- [ ] Port 3001'in boş olduğunu kontrol ettim
- [ ] `BASLANGIC_REHBERI.md` dosyasını okudum
- [ ] `MYSQL_KURULUM.md` dosyasını okudum

## 📝 Notlar

### Önemli Bilgiler
- [ ] Admin kullanıcısı bilgileri not edildi
  - Email: admin@pomodoro.com
  - Şifre: admin123
- [ ] Server URL not edildi: http://192.168.1.100:3001
- [ ] MySQL şifresi güvenli bir yerde saklandı

### Yedekleme
- [ ] Veritabanı yedekleme planı yapıldı
- [ ] `.env` dosyası yedeklendi
- [ ] Proje dosyaları yedeklendi

## 🎉 Tamamlandı!

Tüm adımlar tamamlandıysa, tebrikler! Sisteminiz hazır.

### Sonraki Adımlar
- [ ] `README_MYSQL.md` dosyasını okudum
- [ ] `API_REFERENCE.md` dosyasına göz attım
- [ ] `ARCHITECTURE.md` dosyasını inceledim
- [ ] Uygulamayı kullanmaya başladım

## 📞 Yardım

Sorun yaşarsanız:
1. Console loglarını kontrol edin
2. Dokümantasyon dosyalarını okuyun
3. Hata mesajlarını not edin
4. Adım adım tekrar deneyin

---

**Başarılar!** 🍅

Kurulum tarihi: _______________
Kurulum yapan: _______________
Notlar: _______________

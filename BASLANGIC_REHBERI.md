# Pomodoro Uygulaması - MySQL Geçiş Başlangıç Rehberi

## 🎯 Genel Bakış

Uygulamanız artık AsyncStorage yerine MySQL veritabanı kullanıyor. Bu rehber, sistemi çalıştırmak için gereken adımları açıklar.

## 📋 Gereksinimler

1. Node.js (v14 veya üzeri)
2. MySQL Server (v5.7 veya üzeri) VEYA XAMPP
3. npm veya yarn

## 🚀 Kurulum Adımları

### Adım 1: MySQL Kurulumu

#### Seçenek A: XAMPP (Önerilen - Kolay)
1. [XAMPP](https://www.apachefriends.org/) indirin ve kurun
2. XAMPP Control Panel'i açın
3. "MySQL" yanındaki "Start" butonuna tıklayın
4. "Admin" butonuna tıklayarak phpMyAdmin'i açın

#### Seçenek B: MySQL Community Server
1. [MySQL Community Server](https://dev.mysql.com/downloads/mysql/) indirin
2. Kurulum sırasında root şifresini belirleyin
3. MySQL Workbench'i de kurabilirsiniz

### Adım 2: Veritabanı Oluşturma

#### phpMyAdmin ile (XAMPP kullanıyorsanız):
1. Tarayıcıda http://localhost/phpmyadmin açın
2. "SQL" sekmesine tıklayın
3. `server/database.sql` dosyasını bir metin editöründe açın
4. Tüm içeriği kopyalayıp phpMyAdmin'deki SQL kutusuna yapıştırın
5. "Go" butonuna tıklayın

#### MySQL Workbench ile:
1. MySQL Workbench'i açın
2. Bağlantınızı seçin
3. File > Open SQL Script > `server/database.sql` seçin
4. Execute (⚡) butonuna tıklayın

#### Komut satırı ile:
```bash
mysql -u root -p < server/database.sql
```

### Adım 3: Sunucu Yapılandırması

`server/.env` dosyasını düzenleyin:

```env
PORT=3001

# MySQL Veritabanı Ayarları
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=          # XAMPP kullanıyorsanız boş bırakın
DB_NAME=pomodoro_app

# JWT Secret Key
JWT_SECRET=pomodoro_secret_key_2024
```

**ÖNEMLİ:** 
- XAMPP kullanıyorsanız `DB_PASSWORD` boş bırakın
- MySQL Community Server kullanıyorsanız kurulum sırasında belirlediğiniz şifreyi yazın

### Adım 4: Bağımlılıkları Yükleme

```bash
# Server bağımlılıkları
cd server
npm install

# Ana proje bağımlılıkları (eğer yüklemediyseniz)
cd ..
npm install
```

### Adım 5: Sunucuyu Başlatma

```bash
cd server
node index.js
```

Başarılı olursa şu mesajları göreceksiniz:
```
✅ MySQL veritabanına bağlandı
Sunucu 3001 portunda çalışıyor
Local: http://localhost:3001
Network: http://192.168.1.100:3001
```

### Adım 6: Uygulamayı Başlatma

Yeni bir terminal açın:

```bash
npm start
```

## ✅ Test Etme

### 1. Sunucu Testi
Tarayıcıda açın: http://localhost:3001/api/health

Beklenen yanıt:
```json
{
  "status": "OK",
  "message": "Sunucu çalışıyor"
}
```

### 2. Uygulama Testi
1. Uygulamayı açın
2. Yeni bir hesap oluşturun
3. Giriş yapın
4. Bir Pomodoro başlatın ve tamamlayın
5. İstatistiklerinizi kontrol edin

## 🔧 Sorun Giderme

### "MySQL bağlantı hatası"
**Çözüm:**
1. MySQL servisinin çalıştığından emin olun (XAMPP'te "Running" yazmalı)
2. `.env` dosyasındaki şifrenin doğru olduğunu kontrol edin
3. Veritabanı adının `pomodoro_app` olduğunu kontrol edin

### "Table doesn't exist"
**Çözüm:**
1. `database.sql` dosyasının tamamen çalıştırıldığından emin olun
2. phpMyAdmin'de "pomodoro_app" veritabanını seçin
3. Sol tarafta tabloları görebilmelisiniz (users, groups, vb.)

### "Port 3001 already in use"
**Çözüm:**
1. Başka bir sunucu zaten çalışıyor olabilir
2. Terminalde `Ctrl+C` ile durdurun
3. Veya `.env` dosyasında farklı bir port kullanın

### "Cannot connect to server"
**Çözüm:**
1. Sunucunun çalıştığından emin olun
2. `src/config/config.js` dosyasındaki IP adresini kontrol edin
3. Firewall ayarlarını kontrol edin

## 📊 Veri Taşıma (Eski Verileriniz Varsa)

Eğer AsyncStorage'da eski verileriniz varsa:

1. Uygulamayı açın
2. Admin Panel'e gidin (IP: 192.168.1.100'den)
3. "Verileri Dışa Aktar" butonuna tıklayın
4. JSON dosyasını kaydedin

**Not:** Veri import özelliği gelecek güncellemede eklenecek.

## 🎓 Yeni Özellikler

### JWT Token Kimlik Doğrulama
- Artık güvenli token tabanlı giriş sistemi var
- Token'lar 30 gün geçerli
- Otomatik oturum yönetimi

### Şifre Güvenliği
- Şifreler bcrypt ile hash'lenir
- Veritabanında düz metin şifre saklanmaz

### Performans İyileştirmeleri
- Connection pooling
- İndekslenmiş sorgular
- Optimize edilmiş veritabanı yapısı

## 📝 Önemli Notlar

1. **İlk Kullanıcı:** Veritabanı oluşturulduğunda otomatik admin kullanıcısı eklenir:
   - Email: admin@pomodoro.com
   - Şifre: admin123
   - Kullanıcı adı: admin

2. **Veri Kalıcılığı:** Artık tüm veriler MySQL'de saklanıyor, uygulama kapatılsa bile veriler kaybolmaz

3. **Çoklu Cihaz:** Aynı hesaba farklı cihazlardan giriş yapabilirsiniz

4. **Yedekleme:** MySQL veritabanınızı düzenli olarak yedekleyin

## 🆘 Yardım

Sorun yaşarsanız:
1. `MYSQL_KURULUM.md` dosyasını okuyun
2. `MYSQL_MIGRATION_SUMMARY.md` dosyasında teknik detayları bulabilirsiniz
3. Console loglarını kontrol edin (hem sunucu hem uygulama)

## 🎉 Başarılı Kurulum Sonrası

Artık şunları yapabilirsiniz:
- ✅ Güvenli kullanıcı kaydı ve girişi
- ✅ Pomodoro geçmişi kaydetme
- ✅ Streak takibi
- ✅ Grup oluşturma ve katılma
- ✅ Arkadaş ekleme
- ✅ Grup davetleri gönderme
- ✅ İstatistik görüntüleme
- ✅ Profil yönetimi

Keyifli kullanımlar! 🍅

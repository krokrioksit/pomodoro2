# MySQL Veritabanı Kurulum Rehberi

## 1. MySQL Kurulumu

### Windows için:
1. [MySQL Community Server](https://dev.mysql.com/downloads/mysql/) indirin
2. Kurulum sırasında root şifresini belirleyin
3. MySQL Workbench'i de kurabilirsiniz (opsiyonel)

### Alternatif: XAMPP
1. [XAMPP](https://www.apachefriends.org/) indirin ve kurun
2. XAMPP Control Panel'den MySQL'i başlatın
3. phpMyAdmin'e tarayıcıdan erişin: http://localhost/phpmyadmin

## 2. Veritabanı Oluşturma

### MySQL Workbench veya phpMyAdmin ile:
1. `server/database.sql` dosyasını açın
2. Tüm SQL komutlarını kopyalayın
3. MySQL Workbench veya phpMyAdmin'de çalıştırın

### Komut satırı ile:
```bash
# MySQL'e giriş yapın
mysql -u root -p

# SQL dosyasını çalıştırın
source C:/Users/ahmkg/Desktop/pomodoro/server/database.sql
```

## 3. Sunucu Yapılandırması

`server/.env` dosyasını düzenleyin:

```env
PORT=3001

# MySQL Veritabanı Ayarları
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password_here
DB_NAME=pomodoro_app

# JWT Secret Key
JWT_SECRET=pomodoro_secret_key_2024
```

## 4. Sunucuyu Başlatma

```bash
cd server
npm install
node index.js
```

Sunucu başarıyla başladığında şu mesajları göreceksiniz:
```
✅ MySQL veritabanına bağlandı
Sunucu 3001 portunda çalışıyor
Local: http://localhost:3001
Network: http://192.168.1.100:3001
```

## 5. Test Etme

Tarayıcıda şu adresi açın:
```
http://localhost:3001/api/health
```

Şu yanıtı almalısınız:
```json
{
  "status": "OK",
  "message": "Sunucu çalışıyor"
}
```

## 6. Sorun Giderme

### Bağlantı Hatası
- MySQL servisinin çalıştığından emin olun
- `.env` dosyasındaki şifrenin doğru olduğunu kontrol edin
- Port 3306'nın açık olduğunu kontrol edin

### Tablo Bulunamadı Hatası
- `database.sql` dosyasının tamamen çalıştırıldığından emin olun
- Veritabanı adının `pomodoro_app` olduğunu kontrol edin

### Karakter Seti Hatası
- Veritabanının `utf8mb4` karakter setini kullandığından emin olun
- Türkçe karakterler için bu önemlidir

## 7. Veri Taşıma (AsyncStorage'dan MySQL'e)

Mevcut AsyncStorage verilerinizi MySQL'e taşımak için:

1. Uygulamayı açın ve Admin Panel'e gidin
2. "Verileri Dışa Aktar" butonuna tıklayın
3. JSON dosyasını kaydedin
4. Backend'e veri import endpoint'i eklenecek (gelecek güncelleme)

## Notlar

- İlk kurulumda admin kullanıcısı otomatik oluşturulur:
  - Email: admin@pomodoro.com
  - Şifre: admin123
  - Kullanıcı adı: admin

- Tüm şifreler bcrypt ile hash'lenir
- JWT token'lar 30 gün geçerlidir
- Veritabanı bağlantıları connection pool ile yönetilir

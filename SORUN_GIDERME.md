# Sorun Giderme

## "Localhost bağlanmayı reddetti" Hatası

Bu hata, mobil cihazınızın bilgisayarınızdaki sunucuya bağlanamadığı anlamına gelir.

### Çözüm Adımları:

#### 1. Backend Sunucusunu Başlatın

```bash
cd server
npm install
npm start
```

Sunucu başarıyla başladığında şunu görmelisiniz:
```
Sunucu 3001 portunda çalışıyor
Local: http://localhost:3001
Network: http://<your-ip>:3001
```

#### 2. IP Adresinizi Bulun

Windows'ta:
```bash
ipconfig
```

IPv4 Address satırını bulun (örnek: 192.168.1.100)

#### 3. Config Dosyasını Güncelleyin

`src/config/config.js` dosyasını açın ve IP adresinizi yazın:

```javascript
const YOUR_COMPUTER_IP = '192.168.1.100'; // BURAYA KENDİ IP'NİZİ YAZIN
```

#### 4. Aynı WiFi Ağında Olduğunuzdan Emin Olun

- Bilgisayar ve telefon aynı WiFi ağına bağlı olmalı
- Misafir ağı (guest network) kullanmayın

#### 5. Güvenlik Duvarını Kontrol Edin

Windows Defender Firewall'da 3001 portuna izin verin:

```bash
netsh advfirewall firewall add rule name="Pomodoro Server" dir=in action=allow protocol=TCP localport=3001
```

#### 6. Uygulamayı Yeniden Başlatın

Expo uygulamasını tamamen kapatıp tekrar açın.

### Test Etme

Tarayıcıdan test edin:
```
http://192.168.1.100:3001
```

Eğer "Cannot GET /" mesajı görüyorsanız sunucu çalışıyor demektir.

### Hala Çalışmıyorsa

1. Antivirüs yazılımını geçici olarak devre dışı bırakın
2. VPN kullanıyorsanız kapatın
3. Router ayarlarında AP Isolation kapalı olmalı

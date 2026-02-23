# Veri Saklama Sistemi

Bu uygulama **AsyncStorage** kullanarak tüm verileri kalıcı olarak saklar.

## Saklanan Veriler

### Kullanıcı Verileri
- `users` - Tüm kullanıcı hesapları
- `currentUser` - Giriş yapmış kullanıcı
- `badges_{userId}` - Kullanıcı rozetleri
- `streak_{userId}` - Kullanıcı streak verileri

### Grup Verileri
- `groups` - Tüm gruplar
- `groupMemberships_{userId}` - Kullanıcının grup üyelikleri
- `invitations_{userId}` - Grup davetleri

### Arkadaşlık Verileri
- `friends_{userId}` - Kullanıcının arkadaşları
- `friendRequests_{userId}` - Arkadaşlık istekleri

### İstatistik Verileri
- `pomodoroHistory` - Tamamlanan pomodorolar
- `weeklyRankings` - Haftalık sıralamalar

## Veri Kalıcılığı

AsyncStorage verileri:
- ✅ Uygulama kapatılsa bile kalır
- ✅ Telefon yeniden başlatılsa bile kalır
- ✅ Tarayıcı kapatılsa bile kalır (web için localStorage)
- ❌ Uygulama silinirse kaybolur
- ❌ Tarayıcı önbelleği temizlenirse kaybolur (web için)

## Veri Temizleme

Tüm verileri temizlemek için:
```javascript
await AsyncStorage.clear();
```

Belirli bir veriyi silmek için:
```javascript
await AsyncStorage.removeItem('keyName');
```

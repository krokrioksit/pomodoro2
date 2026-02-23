// Sunucu yapılandırması
// ÖNEMLI: Mobil cihazdan test ediyorsanız localhost yerine bilgisayarınızın IP adresini kullanın
// IP bulmak için: Windows'ta "ipconfig", Mac/Linux'ta "ifconfig" komutunu çalıştırın

// Bilgisayarınızın IP adresini buraya yazın (örnek: 192.168.1.100)
const YOUR_COMPUTER_IP = '192.168.1.100'; // BURAYA KENDİ IP'NİZİ YAZIN

// Expo Go ile test ediyorsanız localhost yerine IP kullanın
export const SERVER_URL = `http://${YOUR_COMPUTER_IP}:3001`;

// Eğer web tarayıcıda test ediyorsanız:
// export const SERVER_URL = 'http://localhost:3001';

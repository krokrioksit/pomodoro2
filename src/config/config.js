// Sunucu yapılandırması
// ÖNEMLI: Mobil cihazdan test ediyorsanız localhost yerine bilgisayarınızın IP adresini kullanın
// IP bulmak için: Windows'ta "ipconfig", Mac/Linux'ta "ifconfig" komutunu çalıştırın

// export const SERVER_URL = 'http://localhost:3001';

// NOT: Mobil cihazdan test ediyorsanız bilgisayarınızın IP adresini kullanın
const YOUR_COMPUTER_IP = '192.168.1.101'; // ipconfig komutundan alındı
export const SERVER_URL = `http://${YOUR_COMPUTER_IP}:3001`;

const mysql = require('mysql2/promise');

// Ortam değişkenlerinden oku, yoksa lokal geliştirme için varsayılanları kullan
const DB_HOST = process.env.DB_HOST || 'localhost';
const DB_USER = process.env.DB_USER || 'root';
const DB_PASSWORD = process.env.DB_PASSWORD || 'root123';
const DB_NAME = process.env.DB_NAME || 'pomodoro_app';
const DB_PORT = Number(process.env.DB_PORT || 3306);

const pool = mysql.createPool({
  host: DB_HOST,
  user: DB_USER,
  password: DB_PASSWORD,
  database: DB_NAME,
  port: DB_PORT,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  charset: 'utf8mb4'
});

// Test bağlantısı
pool.getConnection()
  .then(connection => {
    console.log('✅ MySQL veritabanına bağlandı:', {
      host: DB_HOST,
      port: DB_PORT,
      database: DB_NAME,
      user: DB_USER,
    });
    connection.release();
  })
  .catch(err => {
    const msg = err && err.message ? err.message : String(err);
    console.error('❌ MySQL bağlantı hatası: ' + msg);
  });

module.exports = pool;

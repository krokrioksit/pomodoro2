require('dotenv').config();
const db = require('./config/database');
async function check() {
  try {
    const [rows] = await db.query('SELECT COUNT(*) as count FROM users');
    console.log('User count:', rows[0].count);
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}
check();

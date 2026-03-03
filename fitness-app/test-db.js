// inside fitness-app/test-db.js
const { initPool, getConnection, closePool } = require('./config/db');

(async () => {
  try {
    await initPool();
    const conn = await getConnection();
    const result = await conn.execute('SELECT sysdate FROM dual');
    console.log("DB Connection Test:", result.rows);
    await conn.close();
    await closePool();
    console.log("✅ Oracle DB connection working");
  } catch (err) {
    console.error("❌ DB connection failed:", err);
  }
})();

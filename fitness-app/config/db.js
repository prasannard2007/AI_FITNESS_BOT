const oracledb = require("oracledb");
require("dotenv").config();

// Initialize one shared Oracle pool for the whole app.
async function initPool() {
  try {
    oracledb.outFormat = oracledb.OUT_FORMAT_OBJECT;
    await oracledb.createPool({
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      connectString: process.env.DB_CONNECT,
      poolMin: 1,
      poolMax: 10,
      poolIncrement: 1,
    });
    console.log("Oracle pool created");
  } catch (err) {
    console.error("Error creating Oracle pool:", err);
    throw err;
  }
}

// Get a connection from the pool
async function getConnection() {
  return await oracledb.getPool().getConnection();
}

// Close the pool
async function closePool() {
  try {
    await oracledb.getPool().close(10);
    console.log("Oracle pool closed");
  } catch (err) {
    console.error("Error closing Oracle pool:", err);
  }
}

module.exports = { oracledb, initPool, getConnection, closePool };
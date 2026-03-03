const oracledb = require("oracledb");
require("dotenv").config();

// Initialize one shared Oracle pool for the whole app.
async function initPool() {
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
}

function getConnection() {
  return oracledb.getConnection();
}

async function closePool() {
  await oracledb.getPool().close(10);
  console.log("Oracle pool closed");
}

module.exports = { oracledb, initPool, getConnection, closePool };

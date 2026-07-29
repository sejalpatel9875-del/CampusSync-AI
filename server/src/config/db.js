import mysql from "mysql2/promise";
import { ENV } from "./env.js";

const dbConfig = {
  host: ENV.DB_HOST,
  user: ENV.DB_USER,
  password: ENV.DB_PASSWORD,
  database: ENV.DB_NAME,
  port: ENV.DB_PORT,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
};

let pool;
let isConnected = false;

try {
  pool = mysql.createPool(dbConfig);
} catch (error) {
  console.warn("⚠️ MySQL pool initialization warning:", error.message);
}

export const checkDatabaseConnection = async () => {
  try {
    if (!pool) return false;
    const connection = await pool.getConnection();
    await connection.ping();
    connection.release();
    isConnected = true;
    console.log("✅ MySQL Database Connected Successfully.");
    return true;
  } catch (error) {
    isConnected = false;
    console.log("ℹ️ Running in Mock Data Mode (No active MySQL service connection).");
    return false;
  }
};

export const getDbStatus = () => isConnected;

export default pool;

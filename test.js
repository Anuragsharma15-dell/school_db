require('dotenv').config();

console.log("Connecting with:", {
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
});

const mysql = require('mysql2');
const conn = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: parseInt(process.env.DB_PORT),
  ssl: { rejectUnauthorized: false }
});

conn.connect((err) => {
  if (err) {
    console.error("Connection failed:", err.message);
    console.error("Code:", err.code);
    return;
  }
  console.log("Connected!");
  conn.query('SELECT 1', (err, results) => {
    console.log(err || results);
    conn.end();
  });
});
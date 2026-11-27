import mysql from 'mysql2/promise';
import 'dotenv/config';

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '1q2w3e4r5t6y',
  database: process.env.DB_NAME || 'db_siswa',
  dateStrings: true, // tgl_lahir dikembalikan sebagai teks YYYY-MM-DD
  waitForConnections: true,
  connectionLimit: 10,
});

export default pool;
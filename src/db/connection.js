const { Pool } = require('pg');

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'tasksdb',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'password',
});

const CREATE_TABLE_SQL = [
  'CREATE TABLE IF NOT EXISTS tasks (',
  '  id SERIAL PRIMARY KEY,',
  '  title VARCHAR(255) NOT NULL,',
  '  completed BOOLEAN DEFAULT false,',
  '  created_at TIMESTAMP DEFAULT NOW()',
  ')'
].join(' ');

const initDB = async () => {
  await pool.query(CREATE_TABLE_SQL);
};

module.exports = { pool, initDB };
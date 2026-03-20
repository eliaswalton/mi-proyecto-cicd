const fs = require('fs');

// ── Fix 1: src/app.js — reemplazar console.log por process.stdout ──
const appJs = [
  "require('dotenv').config();",
  "const express = require('express');",
  "const { initDB } = require('./db/connection');",
  "const tasksRouter = require('./routes/tasks');",
  "",
  "const app = express();",
  "app.use(express.json());",
  "",
  "app.get('/health', (req, res) => {",
  "  res.json({ status: 'OK', timestamp: new Date().toISOString() });",
  "});",
  "",
  "app.use('/api/tasks', tasksRouter);",
  "",
  "const PORT = process.env.PORT || 3000;",
  "",
  "if (require.main === module) {",
  "  initDB().then(() => {",
  "    app.listen(PORT, () => {",
  "      process.stdout.write('Server running on port ' + PORT + '\\n');",
  "    });",
  "  });",
  "}",
  "",
  "module.exports = app;",
].join('\n');

fs.writeFileSync('src/app.js', appJs, { encoding: 'utf8' });
console.log('src/app.js corregido OK');

// ── Fix 2: src/db/connection.js — SQL sin backticks ────────────────
const connectionJs = [
  "const { Pool } = require('pg');",
  "",
  "const pool = new Pool({",
  "  host: process.env.DB_HOST || 'localhost',",
  "  port: process.env.DB_PORT || 5432,",
  "  database: process.env.DB_NAME || 'tasksdb',",
  "  user: process.env.DB_USER || 'postgres',",
  "  password: process.env.DB_PASSWORD || 'password',",
  "});",
  "",
  "const CREATE_TABLE_SQL = [",
  "  'CREATE TABLE IF NOT EXISTS tasks (',",
  "  '  id SERIAL PRIMARY KEY,',",
  "  '  title VARCHAR(255) NOT NULL,',",
  "  '  completed BOOLEAN DEFAULT false,',",
  "  '  created_at TIMESTAMP DEFAULT NOW()',",
  "  ')'",
  "].join(' ');",
  "",
  "const initDB = async () => {",
  "  await pool.query(CREATE_TABLE_SQL);",
  "};",
  "",
  "module.exports = { pool, initDB };",
].join('\n');

fs.writeFileSync('src/db/connection.js', connectionJs, { encoding: 'utf8' });
console.log('src/db/connection.js corregido OK');

console.log('\nAhora corre: npm run lint');

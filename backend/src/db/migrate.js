// src/db/migrate.js
// Run once: node src/db/migrate.js
// Creates all tables from scratch
require('dotenv').config();
const pool = require('./pool');

const SQL = `
-- ── USERS ──────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS users (
  id          SERIAL PRIMARY KEY,
  name        VARCHAR(100)  NOT NULL,
  email       VARCHAR(255)  NOT NULL UNIQUE,
  password    VARCHAR(255)  NOT NULL,           -- bcrypt hash
  joined_at   TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

-- ── FAVORITES ─────────────────────────────────────────────
-- Stores which strategy IDs a user has saved (e.g. 'bluegreen', 'canary')
CREATE TABLE IF NOT EXISTS favorites (
  id            SERIAL PRIMARY KEY,
  user_id       INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  strategy_id   VARCHAR(50) NOT NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, strategy_id)
);

-- ── CHECKLIST STATE ────────────────────────────────────────
-- Stores each checkbox state per user (item_id = e.g. 'chk_1', checked = true/false)
CREATE TABLE IF NOT EXISTS checklist_state (
  id          SERIAL PRIMARY KEY,
  user_id     INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  item_id     VARCHAR(50) NOT NULL,
  checked     BOOLEAN NOT NULL DEFAULT FALSE,
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, item_id)
);

-- ── INDEXES for fast queries ────────────────────────────────
CREATE INDEX IF NOT EXISTS idx_favorites_user   ON favorites(user_id);
CREATE INDEX IF NOT EXISTS idx_checklist_user   ON checklist_state(user_id);
CREATE INDEX IF NOT EXISTS idx_users_email      ON users(email);
`;

async function migrate() {
  const client = await pool.connect();
  try {
    console.log('🔄 Running migrations...');
    await client.query(SQL);
    console.log('✅ All tables created successfully!');
    console.log('   Tables: users, favorites, checklist_state');
  } catch (err) {
    console.error('❌ Migration failed:', err.message);
    process.exit(1);
  } finally {
    client.release();
    await pool.end();
  }
}

migrate();

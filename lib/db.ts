import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.join(process.cwd(), 'cidade-inteligente.db');
const db = new Database(dbPath);

// Initialize database tables immediately
function initDatabase() {
  // Users table
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT,
      phone TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Reports table
  db.exec(`
    CREATE TABLE IF NOT EXISTS reports (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      category TEXT NOT NULL,
      description TEXT NOT NULL,
      photo TEXT,
      latitude REAL NOT NULL,
      longitude REAL NOT NULL,
      address TEXT,
      district TEXT,
      status TEXT DEFAULT 'recebido',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id)
    )
  `);

  // Status history table
  db.exec(`
    CREATE TABLE IF NOT EXISTS status_history (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      report_id INTEGER NOT NULL,
      status TEXT NOT NULL,
      comment TEXT,
      changed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      changed_by TEXT,
      FOREIGN KEY (report_id) REFERENCES reports(id)
    )
  `);

  console.log('Database initialized successfully');
}

// Execute initialization
initDatabase();

export { initDatabase };

// Report operations
export const reportQueries = {
  create: db.prepare(`
    INSERT INTO reports (user_id, category, description, photo, latitude, longitude, address, district, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `),

  getAll: db.prepare(`
    SELECT * FROM reports ORDER BY created_at DESC
  `),

  getById: db.prepare(`
    SELECT * FROM reports WHERE id = ?
  `),

  getByUserId: db.prepare(`
    SELECT * FROM reports WHERE user_id = ? ORDER BY created_at DESC
  `),

  updateStatus: db.prepare(`
    UPDATE reports SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?
  `),

  getByStatus: db.prepare(`
    SELECT * FROM reports WHERE status = ? ORDER BY created_at DESC
  `),

  getByCategory: db.prepare(`
    SELECT * FROM reports WHERE category = ? ORDER BY created_at DESC
  `),

  getByDistrict: db.prepare(`
    SELECT * FROM reports WHERE district = ? ORDER BY created_at DESC
  `),
};

// Status history operations
export const statusHistoryQueries = {
  create: db.prepare(`
    INSERT INTO status_history (report_id, status, comment, changed_by)
    VALUES (?, ?, ?, ?)
  `),

  getByReportId: db.prepare(`
    SELECT * FROM status_history WHERE report_id = ? ORDER BY changed_at ASC
  `),
};

// User operations
export const userQueries = {
  create: db.prepare(`
    INSERT INTO users (name, email, phone)
    VALUES (?, ?, ?)
  `),

  getById: db.prepare(`
    SELECT * FROM users WHERE id = ?
  `),
};

// Database is already initialized at the top


export default db;

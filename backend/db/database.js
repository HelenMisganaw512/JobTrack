import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

// Build an absolute path to the SQLite file inside backend/db/job_tracker.db
// so it always points to the same database regardless of where node is started.
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbPath = path.join(__dirname, 'job_tracker.db');

// Open (or create if missing) the SQLite database file using Node's built-in SQLite module.
const db = new DatabaseSync(dbPath);

// Create the applications table on startup if it does not already exist.
db.exec(`
  CREATE TABLE IF NOT EXISTS applications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    company TEXT NOT NULL,
    role TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'Applied',
    work_mode TEXT NOT NULL DEFAULT 'Remote',
    applied_date TEXT NOT NULL,
    job_url TEXT NOT NULL DEFAULT '',
    notes TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
`);

export default db;

import type { Pool, RowDataPacket } from 'mysql2/promise';
import mysql from 'mysql2/promise';
import BetterSqlite3 from 'better-sqlite3';
import type { Database as BetterSqlite3Database } from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

declare global {
  var mysqlPool: Pool | undefined;
  var sqliteDb: BetterSqlite3Database | undefined;
}

const DB_PROVIDER = (process.env.DB_PROVIDER || 'mysql').toLowerCase();

// Lazily initialize MySQL pool
function getMysqlPool(): Pool {
  if (!global.mysqlPool) {
    const host = process.env.MYSQL_HOST || 'localhost';
    const user = process.env.MYSQL_USER || 'root';
    const password = process.env.MYSQL_PASSWORD || '';
    const database = process.env.MYSQL_DATABASE || 'schools_db';

    global.mysqlPool = mysql.createPool({
      host,
      user,
      password,
      database,
      connectionLimit: 10,
      supportBigNumbers: true,
      waitForConnections: true,
    });
  }
  return global.mysqlPool;
}

// Lazily initialize SQLite database (better-sqlite3)
function getSqliteDb() {
  if (!global.sqliteDb) {
    const isVercel = Boolean(process.env.VERCEL);
    const dataDir = isVercel ? '/tmp' : process.cwd();
    const filePath = path.join(dataDir, 'data.sqlite');
    // Ensure file exists
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, '');
    }
    const db = new BetterSqlite3(filePath);
    db.pragma('journal_mode = WAL');
    // Basic schema bootstrap (idempotent)
    db.exec(`
      CREATE TABLE IF NOT EXISTS schools (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        address TEXT NOT NULL,
        city TEXT NOT NULL,
        state TEXT NOT NULL,
        contact TEXT NOT NULL,
        image TEXT NOT NULL,
        email_id TEXT NOT NULL
      );
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        password_hash TEXT NOT NULL,
        created_at TEXT DEFAULT (datetime('now'))
      );
      CREATE TABLE IF NOT EXISTS posts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        slug TEXT NOT NULL UNIQUE,
        excerpt TEXT NOT NULL,
        content TEXT NOT NULL,
        category TEXT NOT NULL,
        image TEXT DEFAULT NULL,
        author TEXT DEFAULT 'Editorial',
        reading_time_minutes INTEGER DEFAULT 5,
        created_at TEXT DEFAULT (datetime('now'))
      );
    `);
    global.sqliteDb = db;
  }
  return global.sqliteDb;
}

export async function query<T>(sql: string, params: unknown[] = []): Promise<T[]> {
  if (DB_PROVIDER === 'sqlite') {
    const db = getSqliteDb();
    const lower = sql.trim().toLowerCase();
    if (lower.startsWith('select')) {
      const stmt = db.prepare(sql);
      const rows = stmt.all(...params);
      return rows as T[];
    }
    const stmt = db.prepare(sql);
    stmt.run(...params);
    return [] as T[];
  }

  const pool = getMysqlPool();
  const [rows] = await pool.query<RowDataPacket[]>(sql, params);
  return rows as unknown as T[];
}



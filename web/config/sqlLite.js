import sqlite3 from "sqlite3";
import { open } from "sqlite";
import path from "path";

const dbPath = path.resolve("./database.sqlite");

export const db = await open({
  filename: dbPath,
  driver: sqlite3.Database
});

// Create table automatically
await db.run(`
  CREATE TABLE IF NOT EXISTS APP_DATA (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    origin TEXT,
    headers TEXT,
    shop TEXT,
    access_token TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

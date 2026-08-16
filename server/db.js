const path = require("path");
const Database = require("better-sqlite3");

const db = new Database(path.join(__dirname, "rooms.db"));
db.pragma("journal_mode = WAL");

db.exec(`
  CREATE TABLE IF NOT EXISTS rooms (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    room_code    TEXT UNIQUE NOT NULL,
    building     TEXT NOT NULL,
    capacity     INTEGER
  );

  CREATE TABLE IF NOT EXISTS bookings (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    room_id      INTEGER NOT NULL REFERENCES rooms(id),
    module_code  TEXT,
    day_of_week  INTEGER NOT NULL,
    start_time   TEXT NOT NULL,
    end_time     TEXT NOT NULL
  );
`);

module.exports = { db };

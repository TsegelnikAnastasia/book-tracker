const Database = require('better-sqlite3');

const db = new Database('books.sqlite');

db.exec(`
    CREATE TABLE IF NOT EXISTS books (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    pages INTEGER NOT NULL
    )
`);

module.exports = db;

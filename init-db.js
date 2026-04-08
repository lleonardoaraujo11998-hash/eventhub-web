const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const dbPath = path.join(__dirname, "database", "database.sqlite");
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
  console.log("Criando tabelas...");

  db.run("DROP TABLE IF EXISTS users");
  db.run("DROP TABLE IF EXISTS events");

  db.run(`
    CREATE TABLE users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password TEXT NOT NULL,
      cep TEXT,
      address TEXT
    )
  `);

  db.run(`
    CREATE TABLE events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      category TEXT NOT NULL CHECK(category IN ('religioso', 'show', 'tecnologia')),
      cep TEXT,
      address TEXT,
      banner TEXT,
      manual TEXT
    )
  `);

  console.log("Banco criado!");
});

db.close();
const db = require("../database/db");

const EventModel = {
  createEvent({ title, category, cep, address, banner, manual }, callback) {
    const sql = `
      INSERT INTO events (title, category, cep, address, banner, manual)
      VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.run(sql, [title, category, cep, address, banner, manual], function (err) {
      callback(err, this ? this.lastID : null);
    });
  },

  getAllEvents(callback) {
    const sql = `SELECT * FROM events ORDER BY id DESC`;

    db.all(sql, [], (err, rows) => {
      callback(err, rows);
    });
  },

  deleteEvent(id, callback) {
    const sql = `DELETE FROM events WHERE id = ?`;

    db.run(sql, [id], function (err) {
      callback(err, this ? this.changes : 0);
    });
  }
};

module.exports = EventModel;
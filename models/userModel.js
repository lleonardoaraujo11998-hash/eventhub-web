const db = require("../database/db");

const UserModel = {
  createUser({ name, email, password, cep, address }, callback) {
    const sql = `
      INSERT INTO users (name, email, password, cep, address)
      VALUES (?, ?, ?, ?, ?)
    `;

    db.run(sql, [name, email, password, cep, address], function (err) {
      callback(err, this ? this.lastID : null);
    });
  },

  findUserByEmailAndPassword(email, password, callback) {
    const sql = `
      SELECT * FROM users
      WHERE email = ? AND password = ?
    `;

    db.get(sql, [email, password], (err, user) => {
      callback(err, user);
    });
  }
};

module.exports = UserModel;
const db = require("../database/db");

function run(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) return reject(err);
      resolve({ lastID: this.lastID, changes: this.changes });
    });
  });
}

function get(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) return reject(err);
      resolve(row);
    });
  });
}

function all(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) return reject(err);
      resolve(rows);
    });
  });
}

async function createUser({ nome, email }) {
  const result = await run(
    `INSERT INTO usuarios (nome, email, status) VALUES (?, ?, 'ativo')`,
    [nome, email]
  );

  return get(`SELECT * FROM usuarios WHERE id = ?`, [result.lastID]);
}

function listUsers() {
  return all(`SELECT * FROM usuarios ORDER BY id DESC`);
}

function getUserById(id) {
  return get(`SELECT * FROM usuarios WHERE id = ?`, [id]);
}

async function updateUser(id, { nome, status }) {
  const result = await run(
    `UPDATE usuarios SET nome = ?, status = ? WHERE id = ?`,
    [nome, status, id]
  );
  if (result.changes === 0) return null;
  return getUserById(id);
}

async function deactivateUser(id) {
  const result = await run(
    `UPDATE usuarios SET status = 'inativo' WHERE id = ?`,
    [id]
  );
  if (result.changes === 0) return null;
  return getUserById(id);
}

module.exports = {
  createUser,
  listUsers,
  getUserById,
  updateUser,
  deactivateUser,
};
const userService = require("../services/user.service");

function isValidEmail(email) {
  return typeof email === "string" && email.includes("@") && email.includes(".");
}

async function create(req, res) {
  try {
    const { nome, email } = req.body;

    if (!nome || typeof nome !== "string") {
      return res.status(400).json({ error: "Campo 'nome' é obrigatório." });
    }
    if (!email || !isValidEmail(email)) {
      return res.status(400).json({ error: "Campo 'email' é obrigatório e deve ser válido." });
    }

    const created = await userService.createUser({ nome, email });
    return res.status(201).json(created);
  } catch (err) {
    if (err && err.message && err.message.includes("UNIQUE")) {
      return res.status(400).json({ error: "Email já cadastrado." });
    }
    console.error(err);
    return res.status(500).json({ error: "Erro interno." });
  }
}

async function list(req, res) {
  try {
    const users = await userService.listUsers();
    return res.status(200).json(users);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Erro interno." });
  }
}

async function getById(req, res) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      return res.status(400).json({ error: "ID inválido." });
    }

    const user = await userService.getUserById(id);
    if (!user) return res.status(404).json({ error: "Usuário não encontrado." });

    return res.status(200).json(user);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Erro interno." });
  }
}

async function update(req, res) {
  try {
    const id = Number(req.params.id);
    const { nome, status } = req.body;

    if (!Number.isInteger(id)) {
      return res.status(400).json({ error: "ID inválido." });
    }
    if (!nome || typeof nome !== "string") {
      return res.status(400).json({ error: "Campo 'nome' é obrigatório." });
    }
    if (!status || (status !== "ativo" && status !== "inativo")) {
      return res.status(400).json({ error: "Campo 'status' deve ser 'ativo' ou 'inativo'." });
    }

    const updated = await userService.updateUser(id, { nome, status });
    if (!updated) return res.status(404).json({ error: "Usuário não encontrado." });

    return res.status(200).json(updated);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Erro interno." });
  }
}

async function remove(req, res) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      return res.status(400).json({ error: "ID inválido." });
    }

    const deactivated = await userService.deactivateUser(id);
    if (!deactivated) return res.status(404).json({ error: "Usuário não encontrado." });

    return res.status(200).json(deactivated);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Erro interno." });
  }
}

module.exports = {
  create,
  list,
  getById,
  update,
  remove,
};
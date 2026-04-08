const UserModel = require("../models/userModel");

const authController = {
  register(req, res) {
    const { name, email, password, cep, address } = req.body;

    console.log("CADASTRO RECEBIDO:", req.body);

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Preencha os campos obrigatórios." });
    }

    if (password.length < 8) {
      return res.status(400).json({ message: "A senha deve ter no mínimo 8 caracteres." });
    }

    UserModel.createUser({ name, email, password, cep, address }, (err, userId) => {
      if (err) {
        console.log("ERRO NO CADASTRO:", err.message);

        if (err.message.includes("UNIQUE")) {
          return res.status(400).json({ message: "Email já cadastrado." });
        }

        return res.status(500).json({ message: "Erro ao cadastrar usuário: " + err.message });
      }

      res.json({
        message: "Cadastro realizado com sucesso!",
        userId
      });
    });
  },

  login(req, res) {
    const { email, password } = req.body;

    console.log("LOGIN RECEBIDO:", email, password);

    UserModel.findUserByEmailAndPassword(email, password, (err, user) => {
      if (err) {
        console.log("ERRO LOGIN:", err.message);
        return res.status(500).json({ message: "Erro no servidor." });
      }

      console.log("USUÁRIO ENCONTRADO:", user);

      if (!user) {
        return res.status(401).json({ message: "Email ou senha inválidos." });
      }

      res.json({
        message: "Login realizado com sucesso!",
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          cep: user.cep,
          address: user.address
        }
      });
    });
  }
};

module.exports = authController;
const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

mongoose.connect("mongodb://mongo:27017/meubanco")
.then(() => {
  console.log("Conectado ao MongoDB 🚀");

  app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
  });

})
.catch((err) => {
  console.log("Erro ao conectar:", err);
});

const UsuarioSchema = new mongoose.Schema({
  nome: String,
  email: String,
  idade: Number
});

const Usuario = mongoose.model("Usuario", UsuarioSchema);

app.post("/usuarios", async (req, res) => {
    try {
        const usuario = new Usuario(req.body);
        await usuario.save();
        res.status(201).json(usuario);
    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
});

app.get("/usuarios", async (req, res) => {
    try {
        const usuarios = await Usuario.find();
        res.json(usuarios);
    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
});

app.get("/usuarios/:id", async (req, res) => {
    try {
        const usuario = await Usuario.findById(req.params.id);

        if (!usuario) {
            return res.status(404).json({ mensagem: "Usuário não encontrado" });
        }

        res.json(usuario);
    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
});

app.put("/usuarios/:id", async (req, res) => {
    try {
        const usuario = await Usuario.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!usuario) {
            return res.status(404).json({ mensagem: "Usuário não encontrado" });
        }

        res.json(usuario);
    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
});

app.delete("/usuarios/:id", async (req, res) => {
    try {
        const usuario = await Usuario.findByIdAndDelete(req.params.id);

        if (!usuario) {
            return res.status(404).json({ mensagem: "Usuário não encontrado" });
        }

        res.json({ mensagem: "Usuário deletado com sucesso" });
    } catch (error) {
        res.status(500).json({ erro: error.message });
    }
});

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});

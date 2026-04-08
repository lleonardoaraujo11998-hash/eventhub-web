const EventModel = require("../models/eventModel");

const eventController = {
  createEvent(req, res) {
    const { title, category, cep, address, manual } = req.body;

    if (!title || !category) {
      return res.status(400).json({ message: "Título e categoria são obrigatórios." });
    }

    const banner = req.files?.banner
      ? "/uploads/" + req.files.banner[0].filename
      : null;

    const manualFile = req.files?.manualFile
      ? "/uploads/" + req.files.manualFile[0].filename
      : null;

    EventModel.createEvent(
      {
        title,
        category,
        cep,
        address,
        banner,
        manual: manualFile || manual
      },
      (err, eventId) => {
        if (err) {
          console.log("ERRO AO CADASTRAR EVENTO:", err.message);
          return res.status(500).json({ message: "Erro ao cadastrar evento: " + err.message });
        }

        res.json({
          message: "Evento cadastrado com sucesso!",
          eventId
        });
      }
    );
  },

  getEvents(req, res) {
    EventModel.getAllEvents((err, rows) => {
      if (err) {
        console.log("ERRO AO LISTAR EVENTOS:", err.message);
        return res.status(500).json({ message: "Erro ao buscar eventos." });
      }

      res.json(rows);
    });
  },

  deleteEvent(req, res) {
    const { id } = req.params;

    EventModel.deleteEvent(id, (err, changes) => {
      if (err) {
        console.log("ERRO AO EXCLUIR EVENTO:", err.message);
        return res.status(500).json({ message: "Erro ao excluir evento." });
      }

      if (changes === 0) {
        return res.status(404).json({ message: "Evento não encontrado." });
      }

      res.json({ message: "Evento excluído com sucesso!" });
    });
  }
};

module.exports = eventController;
const Game = require("../models/Game");

exports.getAllGames = async (req, res) => {
  const games = await Game.find();
  res.json(games);
};

exports.getGameById = async (req, res) => {
  const game = await Game.findById(req.params.id);

  if (!game) {
    return res.status(404).json({
      message: "No encontrado"
    });
  }

  res.json(game);
};

exports.createGame = async (req, res) => {
  try {
    const game = await Game.create(req.body);

    res.status(201).json(game);
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
};

exports.updateGame = async (req, res) => {
  const game = await Game.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(game);
};

exports.deleteGame = async (req, res) => {
  await Game.findByIdAndDelete(req.params.id);

  res.json({
    message: "Videojuego eliminado"
  });
};

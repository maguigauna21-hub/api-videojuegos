const express = require("express");
const router = express.Router();

const authMiddleware =
  require("../middleware/authMiddleware");

const {
  getAllGames,
  getGameById,
  createGame,
  updateGame,
  deleteGame
} = require("../controllers/gameController");

router.get("/", getAllGames);
router.get("/:id", getGameById);

router.post(
  "/",
  authMiddleware,
  createGame
);

router.put(
  "/:id",
  authMiddleware,
  updateGame
);

router.delete(
  "/:id",
  authMiddleware,
  deleteGame
);

module.exports = router;
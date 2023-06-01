const express = require("express");
const router = express.Router();
const animes = require("../controller/animes.js");

router.get('/animes', animes.findAll);
router.post('/animes', animes.addAnime);
router.get('/anime/:id', animes.findAll);
router.put('/animes/:id', animes.updateAnime);
router.delete('/animes/:id', animes.deleteAnime);

module.exports = router;
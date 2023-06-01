const animesModels = require("../model/animes.models");

async function findAll(req, res) {
    const animes = await animesModels.findAll();
    res.json(animes);
}

async function findOneAnime(req, res) {
    animesModels.findByPk(req.params.id).then((result) => res.json(result))
}

function addAnime(req,res) {
    animesModels.create({
        nome: reqq.body.nome,
        email: req.body.email
    }).then((result) => res.json(result))
}

async function updateAnime(req,res) {
   await animesModels.update({
    nome: req.body.nome,
    email: req.body.email,
   },
   {
    where: {
        id: req.params.id
    }
   }
   );

   animesModels.findByPk(req.params.id).then((result) => res.json(result));
}

async function deleteAnime(req,res) {
    await animesModels.destroy({
        where: {
            id: req.params.id,
        },
    });

    animesModels.findAll().then((result) => res.json(result));
}
module.exports = {
    findAll,
    findOneAnime,
    addAnime,
    updateAnime,
    deleteAnime
}
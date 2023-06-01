const { Sequelize } = require("sequelize");
const DB = require("../config/DB");

module.exports = DB.define("anime", {
    id: {
        type: Sequelize.INTEGER.UNSIGNED,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
    },
    name: {
        type: Sequelize.STRING,
        allowNull: false,
    },
    rating: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true,
    },
    episode: {
        type: Sequelize.INTEGER,
        allowNull: false,
    },
    categorie: {
        type: Sequelize.ARRAY(Sequelize.STRING),
        allowNull: false,
    },
    studio: {
        type: Sequelize.STRING,
        allowNull: false,
    },
    img: {
        type: Sequelize.STRING,
        allowNull: false,
    }

})

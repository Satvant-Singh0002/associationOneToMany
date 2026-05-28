const { Sequelize, DataTypes } = require('sequelize');
const sequelize = require('../utils/db-connection');

const Class = sequelize.define('Class', {
    
    class_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },

    class_name: {
        type: DataTypes.STRING,
        allowNull: false
    },

    section: {
        type: DataTypes.STRING
    }

});

module.exports = Class;
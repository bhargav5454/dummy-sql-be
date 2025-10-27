const { Sequelize, DataTypes } = require('sequelize');
const sequelize = require('../database/connectDb');

const userSchema = sequelize.define('user', {
    id: {
        type: DataTypes.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    role: {
        type: DataTypes.ENUM('admin', 'lawyer'),
        allowNull: false,
        defaultValue: 'lawyer'
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    },
}, {
    timestamps: false
});

module.exports = userSchema;

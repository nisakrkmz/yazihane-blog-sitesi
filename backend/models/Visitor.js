const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Visitor = sequelize.define('Visitor', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    lastSeen: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
    },
    userAgent: {
        type: DataTypes.STRING,
        allowNull: true,
    }
});

module.exports = Visitor;

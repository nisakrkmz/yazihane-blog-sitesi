const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const SiteMetric = sequelize.define("SiteMetric", {
    siteId: {
        type: DataTypes.INTEGER,
        allowNull: true,
        unique: true,
        references: {
            model: "Sites",
            key: "id"
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE"
    },
    totalVisits: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
        allowNull: false
    }
});

module.exports = SiteMetric;

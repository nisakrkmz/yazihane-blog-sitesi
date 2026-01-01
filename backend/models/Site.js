const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Site = sequelize.define("Site", {
  key: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  domain: {
    type: DataTypes.STRING,
    allowNull: true,
  },
});

module.exports = Site;

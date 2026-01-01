const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const SiteVisit = sequelize.define(
  "SiteVisit",
  {
    siteId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "Sites",
        key: "id",
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
    ipHash: {
      type: DataTypes.STRING(64),
      allowNull: false,
    },
    dayBucket: {
      type: DataTypes.STRING(10),
      allowNull: false,
    },
  },
  {
    indexes: [
      {
        unique: true,
        fields: ["siteId", "ipHash", "dayBucket"],
      },
    ],
  }
);

module.exports = SiteVisit;

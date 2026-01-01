const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const CommunityMember = sequelize.define(
  "CommunityMember",
  {
    communityId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "Communities",
        key: "id",
      },
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "Users",
        key: "id",
      },
    },
    role: {
      type: DataTypes.ENUM("member", "editor", "admin"),
      defaultValue: "member",
    },
  },
  {
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ["communityId", "userId"],
      },
    ],
  }
);

module.exports = CommunityMember;


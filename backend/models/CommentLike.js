const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const CommentLike = sequelize.define(
  "CommentLike",
  {
    commentId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "Comments",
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
  },
  {
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ["commentId", "userId"],
      },
    ],
  }
);

module.exports = CommentLike;


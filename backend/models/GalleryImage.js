const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const GalleryImage = sequelize.define(
  "GalleryImage",
  {
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    imageUrl: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    tags: {
      // Stored as JSON array (works with SQLite)
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
    postId: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    albumId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'Albums',
        key: 'id'
      }
    },
  },
  {
    timestamps: true,
  }
);

module.exports = GalleryImage;

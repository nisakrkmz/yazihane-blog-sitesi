const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const PostCategory = sequelize.define(
  "PostCategory",
  {},
  { timestamps: false }
);

module.exports = PostCategory;

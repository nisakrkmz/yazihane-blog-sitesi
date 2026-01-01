const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Album = sequelize.define(
    "Album",
    {
        title: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        slug: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        coverImageUrl: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        isPublic: {
            type: DataTypes.BOOLEAN,
            defaultValue: true,
        },
        createdById: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'Users',
                key: 'id'
            }
        }
    },
    {
        timestamps: true,
    }
);

module.exports = Album;

const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Chapter = sequelize.define(
  'Chapter',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    law_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'laws',
        key: 'id',
      },
    },
    chapter_number: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    chapter_type: {
      type: DataTypes.ENUM('PART', 'CHAPTER', 'SUB_CHAPTER', 'SCHEDULE', 'APPENDIX'),
      allowNull: false,
      defaultValue: 'CHAPTER',
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    order_index: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
  },
  {
    tableName: 'chapters',
    timestamps: true,
    underscored: true,
  }
);

module.exports = Chapter;

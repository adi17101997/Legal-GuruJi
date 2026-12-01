const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const LawCategoryMap = sequelize.define(
  'LawCategoryMap',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    law_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'laws', key: 'id' },
    },
    legal_category_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'legal_categories', key: 'id' },
    },
  },
  {
    tableName: 'law_category_maps',
    timestamps: true,
    underscored: true,
    indexes: [
      { unique: true, fields: ['law_id', 'legal_category_id'] },
    ],
  }
);

module.exports = LawCategoryMap;

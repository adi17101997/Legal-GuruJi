const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const LegalChecklistTemplate = sequelize.define(
  'LegalChecklistTemplate',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    title: {
      type: DataTypes.STRING(220),
      allowNull: false,
    },
    slug: {
      type: DataTypes.STRING(240),
      allowNull: false,
      unique: true,
    },
    legal_category_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: { model: 'legal_categories', key: 'id' },
    },
    summary: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    applicable_laws: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
    steps: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
    required_documents: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
    estimated_timeline: {
      type: DataTypes.STRING(120),
      allowNull: true,
    },
    is_active: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  },
  {
    tableName: 'legal_checklist_templates',
    timestamps: true,
    underscored: true,
  }
);

module.exports = LegalChecklistTemplate;

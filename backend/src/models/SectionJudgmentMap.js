const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const SectionJudgmentMap = sequelize.define(
  'SectionJudgmentMap',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    section_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'sections', key: 'id' },
    },
    judgment_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'landmark_judgments', key: 'id' },
    },
    relevance_note: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    tableName: 'section_judgment_maps',
    timestamps: true,
    underscored: true,
    indexes: [
      { unique: true, fields: ['section_id', 'judgment_id'] },
    ],
  }
);

module.exports = SectionJudgmentMap;

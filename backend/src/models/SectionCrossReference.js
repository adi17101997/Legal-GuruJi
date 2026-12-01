const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const SectionCrossReference = sequelize.define(
  'SectionCrossReference',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    source_section_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'sections', key: 'id' },
    },
    target_section_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'sections', key: 'id' },
    },
    relation_type: {
      type: DataTypes.ENUM(
        'REPLACES',
        'REPLACED_BY',
        'AMENDS',
        'REFERS_TO',
        'READ_WITH',
        'OVERRIDES',
        'EXPLANATORY_NOTE'
      ),
      allowNull: false,
      defaultValue: 'READ_WITH',
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    tableName: 'section_cross_references',
    timestamps: true,
    underscored: true,
    indexes: [
      { fields: ['source_section_id'] },
      { fields: ['target_section_id'] },
    ],
  }
);

module.exports = SectionCrossReference;

const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const LawAmendment = sequelize.define(
  'LawAmendment',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    target_law_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'laws', key: 'id' },
    },
    amending_law_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: { model: 'laws', key: 'id' },
    },
    amending_act_title: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    effective_date: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    summary: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    affected_sections: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
  },
  {
    tableName: 'law_amendments',
    timestamps: true,
    underscored: true,
  }
);

module.exports = LawAmendment;

const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Jurisdiction = sequelize.define(
  'Jurisdiction',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    code: {
      type: DataTypes.STRING(20),
      allowNull: false,
      unique: true,
    },
    name: {
      type: DataTypes.STRING(120),
      allowNull: false,
    },
    type: {
      type: DataTypes.ENUM('UNION', 'STATE', 'UNION_TERRITORY'),
      allowNull: false,
      defaultValue: 'STATE',
    },
    high_court_name: {
      type: DataTypes.STRING(180),
      allowNull: true,
    },
  },
  {
    tableName: 'jurisdictions',
    timestamps: true,
    underscored: true,
  }
);

module.exports = Jurisdiction;

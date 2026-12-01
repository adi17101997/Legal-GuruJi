const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Case = sequelize.define(
  'Case',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    case_number: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
    },
    legal_request_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    client_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    advocate_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    legal_category_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    title: {
      type: DataTypes.STRING(200),
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    priority: {
      type: DataTypes.ENUM('LOW', 'MEDIUM', 'HIGH', 'URGENT'),
      defaultValue: 'MEDIUM',
    },
    status: {
      type: DataTypes.ENUM('NEW', 'ACTIVE', 'ON_HOLD', 'RESOLVED', 'CLOSED'),
      defaultValue: 'ACTIVE',
      allowNull: false,
    },
    court_name: {
      type: DataTypes.STRING(200),
      allowNull: true,
    },
    case_filing_number: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    next_hearing_date: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    resolved_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    tableName: 'cases',
    timestamps: true,
    underscored: true,
  }
);

module.exports = Case;

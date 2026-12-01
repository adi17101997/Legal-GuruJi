const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const CourtOrTribunal = sequelize.define(
  'CourtOrTribunal',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING(200),
      allowNull: false,
      unique: true,
    },
    short_code: {
      type: DataTypes.STRING(30),
      allowNull: false,
      unique: true,
    },
    court_type: {
      type: DataTypes.ENUM('SUPREME_COURT', 'HIGH_COURT', 'DISTRICT_COURT', 'TRIBUNAL', 'COMMISSION'),
      allowNull: false,
    },
    jurisdiction_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: { model: 'jurisdictions', key: 'id' },
    },
    seat_location: {
      type: DataTypes.STRING(150),
      allowNull: true,
    },
    website_url: {
      type: DataTypes.STRING(300),
      allowNull: true,
    },
  },
  {
    tableName: 'courts_and_tribunals',
    timestamps: true,
    underscored: true,
  }
);

module.exports = CourtOrTribunal;

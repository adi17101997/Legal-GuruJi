const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Availability = sequelize.define(
  'Availability',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    advocate_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    day_of_week: {
      type: DataTypes.INTEGER, // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
      allowNull: false,
      validate: {
        min: 0,
        max: 6,
      },
    },
    start_time: {
      type: DataTypes.STRING(10), // e.g. "09:00"
      allowNull: false,
    },
    end_time: {
      type: DataTypes.STRING(10), // e.g. "17:00"
      allowNull: false,
    },
    slot_duration_minutes: {
      type: DataTypes.INTEGER,
      defaultValue: 30,
    },
    is_active: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  },
  {
    tableName: 'availabilities',
    timestamps: true,
    underscored: true,
  }
);

module.exports = Availability;

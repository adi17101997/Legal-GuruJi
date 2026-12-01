const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Appointment = sequelize.define(
  'Appointment',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    appointment_number: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
    },
    client_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    advocate_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    case_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    legal_request_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    appointment_date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    start_time: {
      type: DataTypes.STRING(10), // e.g. "10:00"
      allowNull: false,
    },
    end_time: {
      type: DataTypes.STRING(10), // e.g. "10:30"
      allowNull: false,
    },
    consultation_type: {
      type: DataTypes.ENUM('ONLINE_VIDEO', 'PHONE', 'IN_PERSON'),
      defaultValue: 'ONLINE_VIDEO',
    },
    status: {
      type: DataTypes.ENUM('REQUESTED', 'CONFIRMED', 'RESCHEDULED', 'COMPLETED', 'CANCELLED'),
      defaultValue: 'REQUESTED',
      allowNull: false,
    },
    meeting_link: {
      type: DataTypes.STRING(500),
      allowNull: true,
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    cancellation_reason: {
      type: DataTypes.STRING(300),
      allowNull: true,
    },
  },
  {
    tableName: 'appointments',
    timestamps: true,
    underscored: true,
  }
);

module.exports = Appointment;

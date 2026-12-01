const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const LegalRequest = sequelize.define(
  'LegalRequest',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    request_number: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
    },
    client_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    legal_category_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    advocate_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    title: {
      type: DataTypes.STRING(200),
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    incident_date: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    state: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    city: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    has_fir: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    has_court_case: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    has_legal_notice: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    is_urgent: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    preferred_contact_method: {
      type: DataTypes.ENUM('PHONE', 'EMAIL', 'VIDEO'),
      defaultValue: 'PHONE',
    },
    contact_name: {
      type: DataTypes.STRING(120),
      allowNull: true,
    },
    contact_phone: {
      type: DataTypes.STRING(20),
      allowNull: true,
    },
    contact_email: {
      type: DataTypes.STRING(150),
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM(
        'NEW',
        'UNDER_REVIEW',
        'LAWYER_ASSIGNED',
        'CONSULTATION_PENDING',
        'IN_PROGRESS',
        'RESOLVED',
        'CLOSED',
        'CANCELLED'
      ),
      defaultValue: 'NEW',
      allowNull: false,
    },
    review_notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    assigned_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    resolved_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    tableName: 'legal_requests',
    timestamps: true,
    underscored: true,
  }
);

module.exports = LegalRequest;

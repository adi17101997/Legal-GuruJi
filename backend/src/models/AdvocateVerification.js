const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const AdvocateVerification = sequelize.define(
  'AdvocateVerification',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    advocate_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'advocates',
        key: 'id',
      },
    },
    document_type: {
      type: DataTypes.ENUM('BAR_COUNCIL_ID', 'ENROLLMENT_CERTIFICATE', 'COP_CERTIFICATE', 'OTHER'),
      allowNull: false,
      defaultValue: 'BAR_COUNCIL_ID',
    },
    document_url: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM('PENDING', 'UNDER_REVIEW', 'VERIFIED', 'REJECTED'),
      defaultValue: 'PENDING',
    },
    review_remarks: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    reviewed_by: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'users',
        key: 'id',
      },
    },
    reviewed_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    tableName: 'advocate_verifications',
    timestamps: true,
    underscored: true,
  }
);

module.exports = AdvocateVerification;

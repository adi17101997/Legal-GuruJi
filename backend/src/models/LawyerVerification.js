const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const LawyerVerification = sequelize.define('LawyerVerification', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  lawyer_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  bar_id_doc_url: {
    type: DataTypes.STRING(500),
    allowNull: true
  },
  certificate_doc_url: {
    type: DataTypes.STRING(500),
    allowNull: true
  },
  id_proof_url: {
    type: DataTypes.STRING(500),
    allowNull: true
  },
  verification_notes: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  reviewed_by_user_id: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  status: {
    type: DataTypes.ENUM('PENDING', 'APPROVED', 'REJECTED', 'MORE_INFO_REQUIRED'),
    defaultValue: 'PENDING',
    allowNull: false
  },
  reviewed_at: {
    type: DataTypes.DATE,
    allowNull: true
  }
}, {
  tableName: 'lawyer_verifications'
});

module.exports = LawyerVerification;

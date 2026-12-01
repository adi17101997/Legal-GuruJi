const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const CaseDocument = sequelize.define('CaseDocument', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  case_id: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  legal_request_id: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  uploaded_by_user_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  file_name: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  original_name: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  file_path: {
    type: DataTypes.STRING(500),
    allowNull: false
  },
  file_size: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  file_type: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  document_category: {
    type: DataTypes.STRING(100),
    defaultValue: 'GENERAL'
  },
  is_confidential: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  }
}, {
  tableName: 'case_documents'
});

module.exports = CaseDocument;

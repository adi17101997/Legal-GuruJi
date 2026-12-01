const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Document = sequelize.define(
  'Document',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
    },
    case_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'cases',
        key: 'id',
      },
    },
    legal_request_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'legal_requests',
        key: 'id',
      },
    },
    file_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    original_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    file_path: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    file_size: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    mime_type: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    document_category: {
      type: DataTypes.STRING,
      defaultValue: 'GENERAL',
    },
    is_confidential: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  },
  {
    tableName: 'documents',
    timestamps: true,
    underscored: true,
  }
);

module.exports = Document;

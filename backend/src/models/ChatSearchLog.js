const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const ChatSearchLog = sequelize.define(
  'ChatSearchLog',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    user_email: {
      type: DataTypes.STRING(150),
      allowNull: true,
    },
    user_role: {
      type: DataTypes.STRING(30),
      allowNull: true,
      defaultValue: 'GUEST',
    },
    source: {
      type: DataTypes.ENUM('CHATBOT', 'AI_ASK', 'SEARCH'),
      allowNull: false,
      defaultValue: 'CHATBOT',
    },
    query: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    classified_category: {
      type: DataTypes.STRING(150),
      allowNull: true,
    },
    response_summary: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    ip_address: {
      type: DataTypes.STRING(60),
      allowNull: true,
    },
  },
  {
    tableName: 'chat_search_logs',
    timestamps: true,
    updatedAt: false,
    underscored: true,
  }
);

module.exports = ChatSearchLog;

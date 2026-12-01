const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const ArticleVersion = sequelize.define(
  'ArticleVersion',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    article_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'legal_articles',
        key: 'id',
      },
    },
    version_number: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
    },
    content_markdown: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    edited_by: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'users',
        key: 'id',
      },
    },
    change_summary: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    tableName: 'article_versions',
    timestamps: true,
    underscored: true,
  }
);

module.exports = ArticleVersion;

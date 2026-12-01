const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const LegalArticle = sequelize.define(
  'LegalArticle',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    slug: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    excerpt: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    content_markdown: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    legal_category_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'legal_categories',
        key: 'id',
      },
    },
    law_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'laws',
        key: 'id',
      },
    },
    section_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'sections',
        key: 'id',
      },
    },
    author_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'users',
        key: 'id',
      },
    },
    reviewer_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'users',
        key: 'id',
      },
    },
    status: {
      type: DataTypes.ENUM('DRAFT', 'REVIEW', 'APPROVED', 'PUBLISHED', 'ARCHIVED'),
      defaultValue: 'DRAFT',
    },
    read_time_minutes: {
      type: DataTypes.INTEGER,
      defaultValue: 5,
    },
    published_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    last_reviewed_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    featured_image_url: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    tags: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
  },
  {
    tableName: 'legal_articles',
    timestamps: true,
    underscored: true,
  }
);

module.exports = LegalArticle;

const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Article = sequelize.define('Article', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  title: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  slug: {
    type: DataTypes.STRING(280),
    allowNull: false,
    unique: true
  },
  category_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  excerpt: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  content_markdown: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  author_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  reviewer_id: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  published_at: {
    type: DataTypes.DATE,
    allowNull: true
  },
  last_reviewed_at: {
    type: DataTypes.DATE,
    allowNull: true
  },
  read_time_minutes: {
    type: DataTypes.INTEGER,
    defaultValue: 5
  },
  thumbnail_url: {
    type: DataTypes.STRING(500),
    allowNull: true
  },
  is_featured: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  status: {
    type: DataTypes.ENUM('DRAFT', 'REVIEW', 'PUBLISHED', 'ARCHIVED'),
    defaultValue: 'PUBLISHED',
    allowNull: false
  }
}, {
  tableName: 'articles'
});

module.exports = Article;

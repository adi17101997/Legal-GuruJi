const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Lesson = sequelize.define('Lesson', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  module_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  title: {
    type: DataTypes.STRING(200),
    allowNull: false
  },
  slug: {
    type: DataTypes.STRING(220),
    allowNull: false
  },
  content_markdown: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  video_url: {
    type: DataTypes.STRING(500),
    allowNull: true
  },
  read_time_minutes: {
    type: DataTypes.INTEGER,
    defaultValue: 5
  },
  resources_json: {
    type: DataTypes.TEXT,
    allowNull: true,
    get() {
      const raw = this.getDataValue('resources_json');
      try {
        return raw ? JSON.parse(raw) : [];
      } catch (e) {
        return [];
      }
    },
    set(val) {
      this.setDataValue('resources_json', typeof val === 'string' ? val : JSON.stringify(val || []));
    }
  },
  order_index: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  status: {
    type: DataTypes.ENUM('DRAFT', 'PUBLISHED'),
    defaultValue: 'PUBLISHED'
  }
}, {
  tableName: 'lessons'
});

module.exports = Lesson;

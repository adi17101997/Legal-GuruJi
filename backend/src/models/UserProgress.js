const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const UserProgress = sequelize.define('UserProgress', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  course_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  completed_lessons: {
    type: DataTypes.TEXT, // Stored as JSON array of lesson IDs
    allowNull: true,
    get() {
      const raw = this.getDataValue('completed_lessons');
      try {
        return raw ? JSON.parse(raw) : [];
      } catch (e) {
        return [];
      }
    },
    set(val) {
      this.setDataValue('completed_lessons', typeof val === 'string' ? val : JSON.stringify(val || []));
    }
  },
  quiz_scores: {
    type: DataTypes.TEXT, // Stored as JSON object { [quizId]: score }
    allowNull: true,
    get() {
      const raw = this.getDataValue('quiz_scores');
      try {
        return raw ? JSON.parse(raw) : {};
      } catch (e) {
        return {};
      }
    },
    set(val) {
      this.setDataValue('quiz_scores', typeof val === 'string' ? val : JSON.stringify(val || {}));
    }
  },
  completion_percentage: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  is_completed: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  last_accessed_lesson_id: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  last_accessed_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'user_progress'
});

module.exports = UserProgress;

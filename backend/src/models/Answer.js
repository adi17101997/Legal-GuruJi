const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Answer = sequelize.define('Answer', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  question_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  answer_text: {
    type: DataTypes.STRING(300),
    allowNull: false
  },
  is_correct: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  }
}, {
  tableName: 'answers'
});

module.exports = Answer;

const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const LandmarkJudgment = sequelize.define(
  'LandmarkJudgment',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    case_title: {
      type: DataTypes.STRING(300),
      allowNull: false,
    },
    slug: {
      type: DataTypes.STRING(320),
      allowNull: false,
      unique: true,
    },
    neutral_citation: {
      type: DataTypes.STRING(120),
      allowNull: true,
    },
    scc_air_citation: {
      type: DataTypes.STRING(150),
      allowNull: true,
    },
    court_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: { model: 'courts_and_tribunals', key: 'id' },
    },
    bench_strength: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    judgment_date: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    ratio_decidendi: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    layman_takeaway: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM('GOOD_LAW', 'DISTINGUISHED', 'OVERRULED'),
      allowNull: false,
      defaultValue: 'GOOD_LAW',
    },
    overruled_by_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: { model: 'landmark_judgments', key: 'id' },
    },
  },
  {
    tableName: 'landmark_judgments',
    timestamps: true,
    underscored: true,
  }
);

module.exports = LandmarkJudgment;

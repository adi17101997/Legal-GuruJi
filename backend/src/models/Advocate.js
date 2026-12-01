const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Advocate = sequelize.define(
  'Advocate',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      unique: true,
      references: {
        model: 'users',
        key: 'id',
      },
    },
    bar_council_enrollment_number: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    state_bar_council: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    experience_years: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
    },
    city: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    state: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    office_address: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    bio: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    practice_areas: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
    languages: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: ['English', 'Hindi'],
    },
    consultation_fee: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 500.0,
    },
    verification_status: {
      type: DataTypes.ENUM(
        'REGISTERED',
        'VERIFICATION_PENDING',
        'UNDER_REVIEW',
        'VERIFIED',
        'REJECTED',
        'SUSPENDED'
      ),
      defaultValue: 'REGISTERED',
    },
    is_available: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    is_published: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    verified_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    rating: {
      type: DataTypes.DECIMAL(3, 2),
      defaultValue: 5.0,
    },
    profile_photo_url: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    tableName: 'advocates',
    timestamps: true,
    underscored: true,
  }
);

module.exports = Advocate;

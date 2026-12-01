const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Law = sequelize.define(
  'Law',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    legal_category_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'legal_categories',
        key: 'id',
      },
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    short_name: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    slug: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    act_number: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    year: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    enactment_date: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    enforcement_date: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    ministry: {
      type: DataTypes.STRING,
      allowNull: true,
      defaultValue: 'Ministry of Law and Justice, Government of India',
    },
    law_type: {
      type: DataTypes.ENUM(
        'CONSTITUTION',
        'CENTRAL_ACT',
        'STATE_ACT',
        'RULES_REGULATION',
        'RULES',
        'REGULATIONS',
        'NOTIFICATION',
        'BYE_LAWS',
        'PRESIDENTIAL_ORDER',
        'ORDINANCE'
      ),
      defaultValue: 'CENTRAL_ACT',
      allowNull: false,
    },
    hindi_title: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    seventh_schedule_list: {
      type: DataTypes.ENUM('UNION', 'STATE', 'CONCURRENT'),
      allowNull: true,
    },
    jurisdiction_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: { model: 'jurisdictions', key: 'id' },
    },
    repealed_by_law_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: { model: 'laws', key: 'id' },
    },
    parent_act_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: { model: 'laws', key: 'id' },
    },
    india_code_url: {
      type: DataTypes.STRING(500),
      allowNull: true,
    },
    gazette_ref: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    is_featured: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    jurisdiction: {
      type: DataTypes.STRING,
      defaultValue: 'ALL_INDIA',
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    objective_preamble: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM('IN_FORCE', 'PARTIALLY_IN_FORCE', 'REPEALED', 'AMENDED', 'PENDING_ENFORCEMENT', 'SPENT'),
      defaultValue: 'IN_FORCE',
    },
    is_active: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  },
  {
    tableName: 'laws',
    timestamps: true,
    underscored: true,
  }
);

module.exports = Law;

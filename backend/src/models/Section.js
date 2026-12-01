const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Section = sequelize.define(
  'Section',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    law_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'laws',
        key: 'id',
      },
    },
    chapter_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'chapters',
        key: 'id',
      },
    },
    content_type: {
      type: DataTypes.ENUM('ARTICLE', 'SECTION', 'RULE', 'REGULATION', 'CLAUSE', 'SCHEDULE', 'SCHEDULE_ITEM'),
      defaultValue: 'SECTION',
      allowNull: false,
    },
    section_number: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    sort_key: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    hindi_title: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    statutory_text: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    hindi_statutory_text: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    provisos: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
    explanations: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
    illustrations: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
    layman_explanation: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    legal_meaning: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    practical_examples: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    key_points: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
    punishment_or_remedy: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    limitation_period: {
      type: DataTypes.STRING(150),
      allowNull: true,
    },
    triable_by_court: {
      type: DataTypes.STRING(150),
      allowNull: true,
    },
    is_cognizable: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
    },
    is_bailable: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
    },
    is_compoundable: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
    },
    state_amendments: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: {},
    },
    effective_from: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    omitted_on: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    related_section_ids: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
    order_index: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
  },
  {
    tableName: 'sections',
    timestamps: true,
    underscored: true,
    indexes: [
      {
        fields: ['law_id', 'section_number'],
      },
    ],
  }
);

module.exports = Section;
